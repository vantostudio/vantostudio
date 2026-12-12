/**
 * Single source of truth for contact and identity details.
 *
 * These were previously repeated across the header, footer, contact form, and
 * the inquiries API. Changing the studio email — e.g. moving off Gmail to an
 * address on vanto.studio — should be one edit here, not five.
 */
export const site = {
  name: "Vanto",
  url: "https://vanto.studio",
  /** Studio contact address. Gmail until a vanto.studio mailbox exists. */
  email: "justmogen@gmail.com",
  /** Digits only, in international format — used to build wa.me links. */
  whatsapp: "254708184850",
  /** Instagram handle, without the @. */
  instagram: "vanto._studio",
  /** Where the studio is based, as shown in the footer. */
  location: "Ngong Town, Kenya",
  /** The one published price: where projects start. Everything is still quoted. */
  startingPrice: "KES 20,000",
  /** Working hours, East Africa Time. */
  hours: "Monday to Friday, 9am–6pm EAT",
  hoursShort: "Mon–Fri, 9am–6pm EAT",
  languages: "English and Swahili",
  description:
    "Vanto designs websites and online stores for businesses in Kenya, with online bookings, M-Pesa and card checkout, and AI assistants for WhatsApp and web chat.",
} as const;

export const mailto = `mailto:${site.email}`;
export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
