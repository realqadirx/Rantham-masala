import { RequestError, errorResponse, limitRate, readSubmission } from "@/lib/request-guard";
import { validateNewsletter } from "@/lib/validation";
import { isEmailConfigured, sendNewsletterEmail } from "@/services/emailService";

export const maxDuration = 45;

const FORM = "newsletter";

// There is no database, so a sign-up is emailed to the business inbox and added to
// the mailing list from there.
export async function POST(request) {
  try {
    const body = await readSubmission(request, FORM);
    const { values, errors, valid } = validateNewsletter(body);
    if (!valid) throw new RequestError(422, "INVALID", errors.email, { errors });

    if (!isEmailConfigured()) {
      console.error(`[${FORM}] SMTP_USER and SMTP_PASS are not set.`);
      throw new RequestError(503, "NOT_CONFIGURED", "Sign-ups aren’t open right now. Please try again later.");
    }
    limitRate(`${FORM}:everyone`, { max: 60, windowMs: 60 * 60 * 1000 });

    try {
      await sendNewsletterEmail(values);
    } catch (error) {
      console.error(`[${FORM}] not sent:`, error.code || error.message);
      throw new RequestError(502, "NOT_SENT", "We couldn’t sign you up just now. Please try again in a few minutes.");
    }
    return Response.json({ ok: true, message: "Thank you. We’ll add you to the list." });
  } catch (error) {
    return errorResponse(error, FORM);
  }
}
