import "server-only";

import nodemailer from "nodemailer";
import { isPlaceholder, site } from "@/data/site";
import { quantityText } from "@/lib/enquiry";

// Emails each trade enquiry to the owner through Gmail SMTP (Nodemailer and a Gmail
// App Password). Nothing is stored: the email is the record.
// WhatsApp sending lives separately, in src/services/whatsappCloudService.js.

const REQUIRED_ENV = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_FROM", "OWNER_EMAIL"];
const TIMEOUT_MS = 10_000;
const COPY_TIMEOUT_MS = 12_000;

/** What is wrong with the mail settings, if anything. Names only, never values. */
export function mailConfigProblems() {
  const missing = REQUIRED_ENV.filter((name) => !process.env[name]?.trim());
  if (missing.length > 0) return [`missing ${missing.join(", ")}`];

  const problems = [];
  // Gmail rewrites any other sender to the signed-in account, so keep them the same.
  if (process.env.MAIL_FROM.trim().toLowerCase() !== process.env.SMTP_USER.trim().toLowerCase()) {
    problems.push("MAIL_FROM must be the same address as SMTP_USER");
  }
  if (!Number.isInteger(Number(process.env.SMTP_PORT))) problems.push("SMTP_PORT must be a number");
  return problems;
}

/* --------------------------------------------------------------- Transport */

// Created once per server instance and reused for every enquiry.
let transporter;

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST.trim(),
      port,
      secure: port === 465,
      requireTLS: port === 587,
      auth: { user: process.env.SMTP_USER.trim(), pass: process.env.SMTP_PASS },
      connectionTimeout: TIMEOUT_MS,
      greetingTimeout: TIMEOUT_MS,
      socketTimeout: TIMEOUT_MS,
    });
  }
  return transporter;
}

/* ---------------------------------------------------------------- Helpers */

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character],
  );

/** Anything that goes into a header (subject, names, addresses) stays on one line. */
const headerSafe = (value) => String(value ?? "").replace(/[\r\n]+/g, " ").trim();

const receivedAt = (date) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(
    date,
  );

/** "Garam Masala", "Garam Masala +2 more" or "General enquiry". */
function productLabel(lines) {
  if (lines.length === 0) return "General enquiry";
  return lines.length === 1 ? lines[0].name : `${lines[0].name} +${lines.length - 1} more`;
}

const sender = () => ({ name: site.name, address: headerSafe(process.env.MAIL_FROM) });

/* --------------------------------------------------------------- Messages */

function ownerEmail({ reference, buyer, lines, receivedAt: date }) {
  const when = `${receivedAt(date)} (IST)`;
  const rows = [
    ["Reference", reference],
    ["Name", buyer.fullName],
    ["Phone", `+91 ${buyer.mobile}`],
    ["Email", buyer.email || "Not given"],
    ["Business", `${buyer.businessName} (${buyer.businessType})`],
    ["Location", `${buyer.city}, ${buyer.state}`],
    ["GSTIN", buyer.gstin || "Not given"],
    ["Message", buyer.message || "None"],
    ["Received", when],
  ];
  const productRows =
    lines.length === 0
      ? [["General enquiry, no products listed", ""]]
      : lines.map((line) => [`${line.name} (${line.packSize})`, quantityText(line)]);

  const text = [
    `New trade enquiry ${reference}`,
    "",
    ...rows.slice(1, 4).map(([label, value]) => `${label}: ${value}`),
    "",
    "Product / Quantity",
    ...productRows.map(([product, quantity]) => (quantity ? `- ${product}: ${quantity}` : `- ${product}`)),
    "",
    ...rows.slice(4).map(([label, value]) => `${label}: ${value}`),
    "",
    "The website does not store enquiries. Keep this email as your record.",
  ].join("\n");

  const cell = "padding:8px 12px;border:1px solid #e6dac2;vertical-align:top;text-align:left;";
  const head = `${cell}background:#f8f2e7;font-weight:bold;white-space:nowrap;`;
  const detailRows = (list) =>
    list
      .map(
        ([label, value]) =>
          `<tr><th scope="row" style="${head}">${escapeHtml(label)}</th><td style="${cell}">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("");
  const products = productRows
    .map(([product, quantity]) => `<tr><td style="${cell}">${escapeHtml(product)}</td><td style="${cell}">${escapeHtml(quantity)}</td></tr>`)
    .join("");

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>New trade enquiry ${escapeHtml(reference)}</title></head>
<body style="margin:0;padding:24px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#24231f;">
<h1 style="font-size:20px;margin:0 0 16px;color:#173b2b;">New trade enquiry ${escapeHtml(reference)}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px;">${detailRows(rows.slice(0, 4))}</table>
<h2 style="font-size:17px;margin:24px 0 8px;color:#173b2b;">Products</h2>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px;">
<tr><th style="${head}">Product</th><th style="${head}">Quantity</th></tr>${products}</table>
<h2 style="font-size:17px;margin:24px 0 8px;color:#173b2b;">Details</h2>
<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px;">${detailRows(rows.slice(4))}</table>
<p style="margin:24px 0 0;color:#5f5a4f;font-size:13px;">${
    buyer.email ? "Reply to this email to write to the buyer. " : "No email given: reply by phone or WhatsApp. "
  }The website does not store enquiries, so keep this email as your record.</p>
</body></html>`;

  return {
    from: sender(),
    to: headerSafe(process.env.OWNER_EMAIL),
    ...(buyer.email && { replyTo: { name: headerSafe(buyer.fullName), address: headerSafe(buyer.email) } }),
    subject: headerSafe(`New Enquiry from ${buyer.fullName} – ${productLabel(lines)}`),
    text,
    html,
  };
}

// The buyer's copy leaves out the free-text message: it should not be relayed to an
// address nobody has verified.
function buyerCopy({ reference, buyer, lines }) {
  const firstName = buyer.fullName.split(" ")[0];
  const intro =
    "Your enquiry has reached our trade team. We’ll get back to you with prices, case sizes and supply terms. Nothing has been ordered or charged.";
  const help = isPlaceholder(site.contact.phone)
    ? "Questions? Reply to this email."
    : `Questions? Reply to this email or call ${site.contact.phone}.`;
  const items =
    lines.length === 0 ? ["General enquiry"] : lines.map((line) => `${line.name} (${line.packSize}): ${quantityText(line)}`);

  return {
    from: sender(),
    to: { name: headerSafe(buyer.fullName), address: headerSafe(buyer.email) },
    replyTo: headerSafe(process.env.OWNER_EMAIL),
    subject: headerSafe(`Your ${site.name} enquiry ${reference}`),
    text: [`Thank you, ${firstName}.`, "", intro, "", `Enquiry reference: ${reference}`, "", ...items, "", help].join("\n"),
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Your ${escapeHtml(site.name)} enquiry</title></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#24231f;">
<p style="margin:0 0 12px;">Thank you, ${escapeHtml(firstName)}.</p>
<p style="margin:0 0 12px;">${escapeHtml(intro)}</p>
<p style="margin:0 0 12px;">Enquiry reference: <strong>${escapeHtml(reference)}</strong></p>
<ul style="margin:0 0 12px;padding-left:20px;">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
<p style="margin:0;color:#5f5a4f;">${escapeHtml(help)}</p>
</body></html>`,
  };
}

/* ---------------------------------------------------------------- Sending */

/**
 * Emails the enquiry to OWNER_EMAIL, then a copy to the buyer if they gave an email.
 * Rejects if the owner email fails. A failed copy only sets `copySent` to false.
 */
export async function sendEnquiryMail(enquiry) {
  const transport = getTransporter();
  await transport.sendMail(ownerEmail(enquiry));

  if (!enquiry.buyer.email || process.env.SEND_CUSTOMER_COPY === "false") return { copySent: false };
  let timer;
  const tooSlow = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("Timed out")), COPY_TIMEOUT_MS);
  });
  try {
    await Promise.race([transport.sendMail(buyerCopy(enquiry)), tooSlow]);
    return { copySent: true };
  } catch (error) {
    console.error(`[enquiry] ${enquiry.reference}: buyer copy not sent:`, error?.code || error?.name);
    return { copySent: false };
  } finally {
    clearTimeout(timer);
  }
}
