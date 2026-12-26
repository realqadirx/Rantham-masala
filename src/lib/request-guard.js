import "server-only";

// Basic abuse protection shared by every form endpoint: same-origin only, small JSON
// bodies, a honeypot, a minimum fill time and rate limits.
//
// Limits live in memory, so each server instance counts on its own and a restart
// clears them. That stops casual abuse. For heavy traffic, add a limit at the host
// (for example Vercel Firewall or Cloudflare) in front of /api.

const MAX_BODY_BYTES = 24 * 1024;
const MIN_FILL_MS = 2000;

export class RequestError extends Error {
  constructor(status, code, message, details = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/* ----------------------------------------------------------- Rate limits */

const hitsByKey = new Map();
const LONGEST_WINDOW_MS = 60 * 60 * 1000;

function forgetOldHits(now) {
  for (const [key, hits] of hitsByKey) {
    if (now - hits.at(-1) > LONGEST_WINDOW_MS) hitsByKey.delete(key);
  }
}

export function limitRate(key, { max, windowMs }) {
  const now = Date.now();
  if (hitsByKey.size > 2000) forgetOldHits(now);

  const hits = (hitsByKey.get(key) ?? []).filter((time) => now - time < windowMs);
  if (hits.length >= max) {
    const retryAfter = Math.ceil((hits[0] + windowMs - now) / 1000);
    const minutes = Math.max(1, Math.ceil(retryAfter / 60));
    throw new RequestError(
      429,
      "RATE_LIMITED",
      `Too many attempts. Please try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`,
      { retryAfter },
    );
  }
  hits.push(now);
  hitsByKey.set(key, hits);
}

/* ---------------------------------------------------------------- Checks */

export const clientAddress = (headers) =>
  headers.get("x-real-ip") || headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

function assertSameOrigin(headers) {
  const origin = headers.get("origin");
  const host = headers.get("x-forwarded-host") || headers.get("host");
  let originHost = null;
  try {
    originHost = new URL(origin).host;
  } catch {
    // Missing or malformed Origin header: handled below.
  }
  if (!originHost || originHost !== host) {
    throw new RequestError(403, "BAD_ORIGIN", "Please submit this form from our website.");
  }
}

async function readJson(request) {
  const tooLarge = () => new RequestError(413, "TOO_LARGE", "That request is too large.");

  if (!request.headers.get("content-type")?.includes("application/json")) {
    throw new RequestError(415, "BAD_TYPE", "Please submit this form from our website.");
  }
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw tooLarge();

  const text = await request.text();
  if (Buffer.byteLength(text) > MAX_BODY_BYTES) throw tooLarge();

  try {
    const body = JSON.parse(text);
    if (body && typeof body === "object" && !Array.isArray(body)) return body;
  } catch {
    // Not JSON: handled below.
  }
  throw new RequestError(400, "BAD_JSON", "Something went wrong with that request. Please try again.");
}

// Rejected openly rather than pretending to succeed, so a real customer caught by
// mistake is never told that an order went through.
function assertHuman({ website, filledFor }) {
  if (website) {
    throw new RequestError(400, "REJECTED", "We couldn’t accept this form. Please contact us directly.");
  }
  if (!(Number(filledFor) >= MIN_FILL_MS)) {
    throw new RequestError(400, "TOO_FAST", "That was quick. Please wait a moment and try again.");
  }
}

/** Runs every check and returns the parsed body. */
export async function readSubmission(request, formName) {
  assertSameOrigin(request.headers);
  limitRate(`${formName}:${clientAddress(request.headers)}`, { max: 8, windowMs: 10 * 60 * 1000 });
  const body = await readJson(request);
  assertHuman(body);
  return body;
}

export function errorResponse(error, formName) {
  if (error instanceof RequestError) {
    const { status, code, message, details } = error;
    return Response.json(
      { ok: false, code, message, errors: details.errors },
      { status, headers: details.retryAfter ? { "Retry-After": String(details.retryAfter) } : {} },
    );
  }
  // Log the failure without any customer details.
  console.error(`[${formName}] unexpected error:`, error?.code || error?.name, error?.message);
  return Response.json(
    { ok: false, code: "SERVER_ERROR", message: "Something went wrong on our side. Please try again." },
    { status: 500 },
  );
}
