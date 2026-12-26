import { BUSINESS_TYPES } from "@/data/site";
import { states } from "@/data/states";

// The same rules run in the browser (instant feedback) and in the route handlers
// (the check that counts). Each function returns cleaned values and an errors map.

const EMAIL = /^[^\s@<>()[\],;:"\\]+@[^\s@<>()[\],;:"\\]+\.[^\s@.<>()[\],;:"\\]{2,}$/;
const LINK = /https?:|www\.|:\/\//i;
const CONTROL_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

const tidy = (value, max) =>
  typeof value === "string"
    ? value.replace(/\r\n?/g, "\n").replace(CONTROL_CHARS, "").trim().slice(0, max)
    : "";

/** One line only: safe to use in an email subject or header. */
const tidyLine = (value, max) => tidy(value, max * 2).replace(/\s+/g, " ").slice(0, max);

/** Accepts 98765 43210, 098765 43210 and +91 98765 43210. */
export function normaliseMobile(value) {
  const digits = tidy(value, 24).replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const checkName = (name) =>
  name.length < 2 || !/\p{L}/u.test(name) || name.includes("@") || LINK.test(name)
    ? "Enter your full name."
    : undefined;

const checkEmail = (email) =>
  EMAIL.test(email) ? undefined : "Enter a valid email address, like name@example.com.";

const checkMobile = (mobile) =>
  /^[6-9]\d{9}$/.test(mobile) ? undefined : "Enter a 10-digit Indian mobile number.";

const withoutEmpty = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message));

/* Error keys follow the order of the form, so the first one is the first field. */

const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

/** The business enquiry form. Email and GSTIN are optional; a message is required
 *  only when no products are on the list (a general enquiry). */
export function validateEnquiry(input, { hasItems = true } = {}) {
  const values = {
    fullName: tidyLine(input.fullName, 80),
    businessName: tidyLine(input.businessName, 120),
    businessType: tidyLine(input.businessType, 60),
    mobile: normaliseMobile(input.mobile),
    email: tidyLine(input.email, 120).toLowerCase(),
    city: tidyLine(input.city, 60),
    state: tidyLine(input.state, 60),
    gstin: tidyLine(input.gstin, 20).replace(/\s/g, "").toUpperCase(),
    message: tidy(input.message, 1000),
  };

  const errors = withoutEmpty({
    fullName: checkName(values.fullName),
    businessName:
      values.businessName.length < 2 || LINK.test(values.businessName)
        ? "Enter your business or shop name."
        : undefined,
    businessType: BUSINESS_TYPES.includes(values.businessType) ? undefined : "Choose your type of business.",
    mobile: checkMobile(values.mobile),
    email: values.email ? checkEmail(values.email) : undefined,
    city: values.city.length < 2 || LINK.test(values.city) ? "Enter your city or town." : undefined,
    state: states.includes(values.state) ? undefined : "Choose your state.",
    gstin: values.gstin && !GSTIN.test(values.gstin) ? "Enter a valid 15-character GSTIN, or leave it blank." : undefined,
    message:
      !hasItems && values.message.length < 10
        ? "Tell us what you’re looking for, at least 10 characters, or add products to your list."
        : undefined,
  });

  return { values, errors, valid: Object.keys(errors).length === 0 };
}

export const CONTACT_TOPICS = [
  "Wholesale or bulk prices",
  "Distributorship",
  "Product question",
  "Something else",
];

export function validateContact(input) {
  const values = {
    name: tidyLine(input.name, 80),
    email: tidyLine(input.email, 120).toLowerCase(),
    mobile: normaliseMobile(input.mobile),
    topic: tidyLine(input.topic, 60),
    message: tidy(input.message, 1500),
  };

  const errors = withoutEmpty({
    name: checkName(values.name),
    email: checkEmail(values.email),
    mobile: values.mobile ? checkMobile(values.mobile) : undefined,
    topic: CONTACT_TOPICS.includes(values.topic) ? undefined : "Choose a topic.",
    message: values.message.length < 10 ? "Tell us a little more, at least 10 characters." : undefined,
  });

  return { values, errors, valid: Object.keys(errors).length === 0 };
}

export function validateNewsletter(input) {
  const values = { email: tidyLine(input.email, 120).toLowerCase() };
  const errors = withoutEmpty({ email: checkEmail(values.email) });
  return { values, errors, valid: Object.keys(errors).length === 0 };
}
