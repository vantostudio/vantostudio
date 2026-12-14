import { campaignLandingPages, services, type ServiceKey } from "./services";

export const timeOptions = [
  "Within a month",
  "One to three months",
  "Later or still exploring",
] as const;

/** What the client is after, in their words rather than ours. */
const needLabels: Record<ServiceKey, string> = {
  websites: "A website",
  stores: "A store or payments",
  assistants: "An AI assistant",
  care: "Care for my Vanto-built site",
};

export const needOptions = [...services.filter(service => service.key !== "care").map(service => needLabels[service.key]), "A campaign landing page", "Not sure yet"] as const;

export const returningCare = needLabels.care;

export function canAddCare(need: string) {
  return [needLabels.websites, needLabels.stores, "A campaign landing page"].includes(need);
}

/** Resolves `/contact?need=` so nothing arbitrary from the URL reaches the brief. */
export function getNeed(key?: string) {
  if (key === campaignLandingPages.key) return "A campaign landing page";
  return key && Object.hasOwn(needLabels, key) ? needLabels[key as ServiceKey] : undefined;
}

/**
 * How the client wants to be reached. This drives both the input's keyboard
 * and validation, and which channel the finished brief is handed off to.
 */
export const contactMethods = [
  {
    value: "Email",
    label: "Email",
    field: "Your email address",
    placeholder: "you@example.com",
    autoComplete: "email",
    inputMode: "email",
  },
  {
    value: "WhatsApp",
    label: "WhatsApp",
    field: "Your WhatsApp number",
    placeholder: "+254 7XX XXX XXX",
    autoComplete: "tel",
    inputMode: "tel",
  },
] as const;

export type ContactMethod = (typeof contactMethods)[number]["value"];

export function getContactMethod(value: string) {
  return contactMethods.find((method) => method.value === value) ?? contactMethods[0];
}

/** A single check per channel, so the error can name what is actually wrong. */
export function validateContact(method: string, value: string) {
  const trimmed = value.trim();
  if (!trimmed) return method === "WhatsApp" ? "Add your WhatsApp number." : "Add your email address.";
  if (method === "WhatsApp") {
    return /^\+?[\d\s()-]{9,}$/.test(trimmed) ? "" : "That number looks incomplete — include the country code.";
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) ? "" : "That email address looks incomplete.";
}
