import "server-only";

import { site } from "@/data/site";
import { quantityText } from "@/lib/enquiry";

// Sends each trade enquiry to the business's WhatsApp, from the server, through
// Meta's WhatsApp Business Cloud API. The buyer doesn't need WhatsApp.
//
// WhatsApp only lets a business start a chat with an approved message template.
// Create a Utility template in WhatsApp Manager with five body variables, e.g.:
//
//   New trade enquiry {{1}}
//   Business: {{2}}
//   Contact: {{3}}
//   Products: {{4}}
//   Message: {{5}}
//   Full details are in the enquiry email.
//
// Then set the WHATSAPP_* values in the environment (see .env.example).

const TIMEOUT_MS = 12_000;
const DEFAULT_VERSION = "v23.0";

const env = () => ({
  token: process.env.WHATSAPP_ACCESS_TOKEN,
  phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID,
  template: process.env.WHATSAPP_TEMPLATE_NAME,
  language: process.env.WHATSAPP_TEMPLATE_LANGUAGE || "en",
  version: process.env.WHATSAPP_API_VERSION || DEFAULT_VERSION,
  // Who receives the enquiry. Defaults to the public WhatsApp number.
  to: (process.env.WHATSAPP_ENQUIRY_TO || site.whatsapp || "").replace(/\D/g, ""),
});

export function isWhatsAppApiConfigured() {
  const { token, phoneNumberId, template, to } = env();
  return Boolean(token && phoneNumberId && template && /^\d{10,15}$/.test(to));
}

/** Template variables can't hold line breaks, tabs or long runs of spaces. */
const param = (text, max) => {
  const flat = String(text).replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat || "None";
};

function productSummary(lines) {
  if (lines.length === 0) return "General enquiry, no products listed";
  const items = lines.map((line) => `${line.name} (${line.packSize}): ${quantityText(line)}`);
  let text = "";
  for (const [index, item] of items.entries()) {
    const next = text ? `${text}; ${item}` : item;
    if (next.length > 380) return `${text}; and ${items.length - index} more (see email)`;
    text = next;
  }
  return text;
}

function templateParameters({ reference, buyer, lines }) {
  const business = [
    `${buyer.businessName} (${buyer.businessType})`,
    `${buyer.city}, ${buyer.state}`,
    buyer.gstin && `GSTIN ${buyer.gstin}`,
  ]
    .filter(Boolean)
    .join(", ");
  const contact = [buyer.fullName, `+91 ${buyer.mobile}`, buyer.email].filter(Boolean).join(", ");

  return [
    param(reference, 40),
    param(business, 200),
    param(contact, 160),
    param(productSummary(lines), 420),
    param(buyer.message || "None", 200),
  ].map((text) => ({ type: "text", text }));
}

/** Sends the enquiry to the business WhatsApp. Rejects if Meta does not accept it. */
export async function sendEnquiryWhatsApp(enquiry) {
  const { token, phoneNumberId, template, language, version, to } = env();

  const response = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: template,
        language: { code: language },
        components: [{ type: "body", parameters: templateParameters(enquiry) }],
      },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    // Meta's error code and message only. The token is never logged.
    const error = new Error(result.error?.message || `HTTP ${response.status}`);
    error.code = result.error?.code ?? response.status;
    throw error;
  }
}
