/**
 * Only websites carry a number. That is where a figure does real work — it
 * stops a poor-fit enquiry before it costs a call. The rest vary too much for
 * a floor to be honest, so they stay quote-based.
 * `key` doubles as the `/contact?need=` value and the page anchor.
 */
export const services = [
  {
    key: "websites",
    number: "01",
    name: "Websites",
    description: "A site that explains what you do and makes the next step obvious.",
    includes: ["Strategy and page structure", "Custom design, every screen size", "Search, speed and analytics set up", "Launch and handover"],
    price: "From KES 10,000",
  },
  {
    key: "stores",
    number: "02",
    name: "Stores & payments",
    description: "Sell or take bookings online, and get paid without chasing anyone.",
    includes: ["Catalogue, cart and checkout", "M-Pesa, card and bank payments", "Orders and stock in one admin", "Receipts and order updates"],
    price: "Quoted per project",
  },
  {
    key: "assistants",
    number: "03",
    name: "AI assistants",
    description: "A chat agent trained on your business that answers customers in your tone, on WhatsApp and on your website.",
    includes: ["Trained on your services, prices and FAQs", "Written in your brand’s voice", "WhatsApp and website chat", "Hands over to a person when it should"],
    price: "Setup quote + monthly running cost",
  },
  {
    key: "care",
    number: "04",
    name: "Care",
    description: "Someone looking after the site once it is live, so it keeps working and keeps improving.",
    includes: ["Monitoring and maintenance", "Content updates", "New pages and improvements", "A monthly summary"],
    price: "Monthly, by scope",
  },
] as const;

export type ServiceKey = (typeof services)[number]["key"];

export const standards = [
  "Works on every current device",
  "Accessible to everyone",
  "Ready for search",
  "Fast, tested, and measured",
  "Yours to own after handover",
] as const;

/** How a quote happens. It stays a conversation, never a checkout. */
export const quoteSteps = [
  ["Tell us", "Three quick questions, sent on WhatsApp or by email."],
  ["We talk", "A short conversation to settle what is needed now and what can wait."],
  ["You get a quote", "Scope, timeline and price in writing, within two business days."],
] as const;
