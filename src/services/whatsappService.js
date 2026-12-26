import { site } from "@/data/site";

export const isWhatsAppConfigured = () => /^\d{10,15}$/.test(site.whatsapp);

// The public "chat with us" link. Enquiries themselves are sent from the server:
// see whatsappCloudService.js.

/** Opens a chat with the message filled in. The visitor still has to press Send. */
export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
