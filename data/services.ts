/**
 * Only a starting price is published (`site.startingPrice`): every service
 * is quoted after a short conversation. `key` doubles as the `/contact?need=` value and the anchor.
 * `pitch` is the problem the service solves, in the customer's terms; `facts`
 * are who it suits, how long it takes and what they are left with.
 */
export const services = [
  {
    key: "websites",
    number: "01",
    name: "Websites",
    description: "A site that explains what you do and makes the next step obvious.",
    includes: ["Strategy and page structure", "Custom design, every screen size", "Search, speed and analytics set up", "Launch and handover"],
    pitch:
      "Most visitors decide within seconds whether you are worth contacting. We plan the pages around the questions your customers actually ask, settle the words and structure before the design, and build it to load quickly on a phone, because that is where most people will see it.",
    facts: { suits: "Businesses with no website, or one they hesitate to share", time: "2–4 weeks", result: "A fast site on your own domain, set up for search, with analytics showing where enquiries come from" },
  },
  {
    key: "stores",
    number: "02",
    name: "Stores & payments",
    description: "Sell or take bookings online, and get paid without chasing anyone.",
    includes: ["Catalogue, cart and checkout", "M-Pesa, card and bank payments", "Orders and stock in one admin", "Receipts and order updates"],
    pitch:
      "Selling through messages works until orders get lost, stock becomes a guess and evenings go to confirming payments. A store takes the order, collects the money, sends the receipt and updates the stock, so what is left for you is packing and delivering.",
    facts: { suits: "Shops selling on Instagram or WhatsApp, and services that take bookings or deposits", time: "4–8 weeks", result: "One admin showing every order, payment and stock level, with accounts in your own name" },
  },
  {
    key: "assistants",
    number: "03",
    name: "AI assistants",
    description: "A chat agent trained on your business that answers customers in your tone, on WhatsApp and on your website.",
    includes: ["Trained on your services, prices and FAQs", "Written in your brand’s voice", "WhatsApp and website chat", "Hands over to a person when it should"],
    pitch:
      "Customers ask the same handful of questions, often after hours, and a slow reply often loses the sale. An assistant answers at once from your own services, prices and policies, in your tone, and passes the conversation to you when someone is ready to buy or needs a person.",
    facts: { suits: "Businesses that get more messages than they can answer", time: "4–8 weeks", result: "Customers answered at any hour, and your time kept for the conversations that need you" },
  },
  {
    key: "care",
    number: "04",
    name: "Care",
    description: "Someone looking after the site once it is live, so it keeps working and keeps improving.",
    includes: ["Monitoring and maintenance", "Content updates", "New pages and improvements", "A monthly summary"],
    pitch:
      "A website is not finished at launch. Prices change, staff change, software needs updating. Care means someone is checking that the site is up, fixing what breaks, making your changes when you send them, and telling you each month what happened and what to improve next.",
    facts: { suits: "Owners who would rather not think about the website", time: "Monthly, from launch", result: "A site that stays current, with help one message away" },
  },
] as const;

export type ServiceKey = (typeof services)[number]["key"];

export const campaignLandingPages = {
  key: "campaign",
  name: "Campaign landing pages",
  description: "Give a product launch, promotion or event one page with a clear next step.",
  includes: [
    "Campaign copy and design for one focused page",
    "A direct path to WhatsApp, booking or checkout",
    "Conversion tracking for the actions that matter to the campaign",
  ],
} as const;

export const standards = [
  "Works on every current device",
  "Accessible to everyone",
  "Ready for search",
  "Fast, tested, and measured",
  "Yours to own after handover",
] as const;

/** Commitments the studio keeps on every project, shown as written. */
export const promises = [
  ["Fixed scope and price", "Agreed in writing before any work starts. The price only changes if the scope does."],
  ["You own everything", "Code, design, domain and accounts are in your name and handed over at launch."],
  ["No hidden fees", "Nothing is charged after launch unless you choose a care plan."],
  ["Honest advice", "If something is not worth building yet, we will say so."],
] as const;

/** How a quote happens. It stays a conversation, never a checkout. */
export const quoteSteps = [
  ["Tell us", "Three quick questions, sent on WhatsApp or by email."],
  ["We talk", "A short conversation to settle what is needed now and what can wait."],
  ["You get a quote", "Scope, timeline and price in writing, within two business days."],
] as const;
