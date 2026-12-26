import "server-only";

import nodemailer from "nodemailer";
import { site } from "@/data/site";

// Credentials are read from the environment, on the server only. "server-only"
// above makes the build fail if this file is ever imported into browser code.

export const isEmailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

const inbox = () =>
  process.env.ENQUIRY_RECEIVER_EMAIL || process.env.ORDER_RECEIVER_EMAIL || process.env.SMTP_USER;
const sender = () => ({ name: site.name, address: process.env.SMTP_USER });

function openTransport() {
  const port = Number(process.env.SMTP_PORT) || 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    pool: true,
    maxConnections: 1,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

/* ------------------------------------------------------------- Templates */

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character],
  );

const withBreaks = (value) => escapeHtml(value).replace(/\n/g, "<br>");

const serif = "font-family:Georgia,'Times New Roman',serif;font-weight:normal;color:#173b2b;";

const heading = (text) => `<h2 style="${serif}font-size:20px;margin:28px 0 8px;">${escapeHtml(text)}</h2>`;

/** Shared frame. Tables and inline styles, because email clients need them. */
function frame({ title, preview, body }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:#f8f2e7;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f2e7;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#24231f;">
<tr><td style="background:#173b2b;border-bottom:3px solid #d5a342;padding:22px 28px;font-family:Georgia,'Times New Roman',serif;font-size:24px;letter-spacing:4px;color:#f8f2e7;">${site.name}</td></tr>
<tr><td style="padding:28px;"><h1 style="${serif}font-size:26px;line-height:1.25;margin:0 0 12px;">${escapeHtml(title)}</h1>${body}</td></tr>
</table></td></tr></table></body></html>`;
}

/* --------------------------------------------------------------- Sending */

async function sendToInbox(message) {
  const transport = openTransport();
  try {
    await transport.sendMail({ from: sender(), to: inbox(), ...message });
  } finally {
    transport.close();
  }
}

export function sendContactEmail({ name, email, mobile, topic, message }) {
  const contact = [`Email: ${email}`, mobile && `Mobile: +91 ${mobile}`].filter(Boolean).join("\n");
  return sendToInbox({
    replyTo: { name, address: email },
    subject: `${topic}: message from ${name}`,
    text: `${topic}\n\n${message}\n\n${name}\n${contact}`,
    html: frame({
      title: topic,
      preview: `Message from ${name}`,
      body: `<p style="margin:0;">${withBreaks(message)}</p>
${heading("From")}<p style="margin:0;">${escapeHtml(name)}<br>${withBreaks(contact)}</p>`,
    }),
  });
}

export function sendNewsletterEmail({ email }) {
  return sendToInbox({
    subject: "New newsletter sign-up",
    text: `${email} signed up for the newsletter on the website.\n\nAdd this address to your mailing list.`,
    html: frame({
      title: "New newsletter sign-up",
      preview: email,
      body: `<p style="margin:0 0 12px;"><strong>${escapeHtml(email)}</strong> signed up for the newsletter on the website.</p><p style="margin:0;">Add this address to your mailing list.</p>`,
    }),
  });
}
