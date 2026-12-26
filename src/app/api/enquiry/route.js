import { randomInt } from "node:crypto";
import { MAX_LINES, describeEnquiry } from "@/lib/enquiry";
import { mailConfigProblems, sendEnquiryMail } from "@/lib/mailer";
import { RequestError, clientAddress, errorResponse, limitRate, readSubmission } from "@/lib/request-guard";
import { validateEnquiry } from "@/lib/validation";
import { isWhatsAppApiConfigured, sendEnquiryWhatsApp } from "@/services/whatsappCloudService";

// POST only. Next.js answers any other method with 405 Method Not Allowed.

export const runtime = "nodejs";
export const maxDuration = 45;

const FORM = "enquiry";
const MINUTE_MS = 60 * 1000;
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // without look-alikes such as 0/O and 1/I
const NOT_SENT = "We couldn’t send your enquiry right now. Please try again in a few minutes.";

/** For example EQ-261221-K7QP. Quoted by buyers, so short and easy to read out. */
function createReference(date) {
  const day = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replace(/\D/g, "");
  const code = Array.from({ length: 4 }, () => LETTERS[randomInt(LETTERS.length)]).join("");
  return `EQ-${day}-${code}`;
}

/** Product names come from the catalogue. Nothing the browser sends sets a name. */
function readProducts({ items }) {
  const requested = Array.isArray(items)
    ? items.filter((item) => item && typeof item === "object").slice(0, MAX_LINES)
    : [];
  const { lines } = describeEnquiry(requested);

  if (lines.length !== requested.length) {
    throw new RequestError(
      400,
      "UNAVAILABLE",
      "A product on your list is no longer in our range. Please review your enquiry list.",
    );
  }
  return lines;
}

/** The shared error response, with the `success: false` this endpoint promises. */
async function failure(error) {
  const response = errorResponse(error, FORM);
  const body = await response.json();
  return Response.json({ success: false, ...body }, { status: response.status, headers: response.headers });
}

export async function POST(request) {
  try {
    limitRate(`${FORM}:ip:${clientAddress(request.headers)}`, { max: 5, windowMs: 15 * MINUTE_MS });

    let body;
    try {
      body = await readSubmission(request, FORM);
    } catch (error) {
      // Honeypot filled in: a bot. Say it worked and send nothing.
      if (error instanceof RequestError && error.code === "REJECTED") {
        return Response.json({ success: true, ok: true });
      }
      throw error;
    }

    const lines = readProducts(body);
    const { values: buyer, errors, valid } = validateEnquiry(body.buyer ?? {}, { hasItems: lines.length > 0 });
    if (!valid) {
      throw new RequestError(400, "INVALID", "Please check the highlighted fields.", { errors });
    }

    const problems = mailConfigProblems();
    if (problems.length > 0) {
      console.error(`[${FORM}] Email is not set up: ${problems.join("; ")}.`);
      throw new RequestError(500, "NOT_CONFIGURED", NOT_SENT);
    }
    limitRate(`${FORM}:everyone`, { max: 60, windowMs: 60 * MINUTE_MS });

    const now = new Date();
    const enquiry = { reference: createReference(now), buyer, lines };

    // Email always; WhatsApp too once its settings are added (see whatsappCloudService.js).
    const sendWhatsApp = isWhatsAppApiConfigured();
    const [emailResult, whatsappResult] = await Promise.allSettled([
      sendEnquiryMail({ ...enquiry, receivedAt: now }),
      sendWhatsApp ? sendEnquiryWhatsApp(enquiry) : Promise.resolve(false),
    ]);

    // Error codes only: no customer details and no credentials in the logs.
    if (emailResult.status === "rejected") {
      console.error(`[${FORM}] ${enquiry.reference}: email not sent:`, emailResult.reason?.code || emailResult.reason?.name);
    }
    if (whatsappResult.status === "rejected") {
      console.error(`[${FORM}] ${enquiry.reference}: WhatsApp not sent:`, whatsappResult.reason?.code || whatsappResult.reason?.name);
    }

    const delivered = {
      email: emailResult.status === "fulfilled",
      whatsapp: sendWhatsApp && whatsappResult.status === "fulfilled",
    };
    if (!delivered.email && !delivered.whatsapp) {
      throw new RequestError(500, "NOT_SENT", NOT_SENT);
    }

    const copySent = delivered.email && emailResult.value.copySent;
    return Response.json({ success: true, ok: true, enquiry: { ...enquiry, delivered, copySent } });
  } catch (error) {
    return failure(error);
  }
}
