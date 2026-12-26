import { RequestError, errorResponse, limitRate, readSubmission } from "@/lib/request-guard";
import { validateContact } from "@/lib/validation";
import { isEmailConfigured, sendContactEmail } from "@/services/emailService";

export const maxDuration = 45;

const FORM = "contact";

export async function POST(request) {
  try {
    const body = await readSubmission(request, FORM);
    const { values, errors, valid } = validateContact(body);
    if (!valid) {
      throw new RequestError(422, "INVALID", "Please check the highlighted fields.", { errors });
    }
    if (!isEmailConfigured()) {
      console.error(`[${FORM}] SMTP_USER and SMTP_PASS are not set.`);
      throw new RequestError(503, "NOT_CONFIGURED", "This form isn’t available right now. Please call us instead.");
    }
    limitRate(`${FORM}:everyone`, { max: 60, windowMs: 60 * 60 * 1000 });

    try {
      await sendContactEmail(values);
    } catch (error) {
      console.error(`[${FORM}] not sent:`, error.code || error.message);
      throw new RequestError(502, "NOT_SENT", "Your message wasn’t sent. Please try again in a few minutes.");
    }
    return Response.json({ ok: true, message: "Thank you. Your message is on its way to our team." });
  } catch (error) {
    return errorResponse(error, FORM);
  }
}
