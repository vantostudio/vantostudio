import { buildTotals } from "./about";
import { promises } from "./services";
import { site } from "./site";

/** Characters per visitor message. */
export const askMaxLength = 300;

/**
 * The chat on the services page is a scripted demo: no model is called and
 * nothing typed leaves the browser. A topic answers any message containing
 * one of its `keywords`; `question` also offers it as a quick question.
 * Earlier topics win ties, so the specific ones come first. Answers repeat
 * what the pages say, so they change here when the pages do.
 */
export const askTopics: { question?: string; keywords: string[]; answer: string }[] = [
  {
    question: "What does a website cost?",
    keywords: ["cost", "price", "pricing", "how much", "quote", "charge", "budget", "rates", "bei", "ngapi"],
    answer:
      `Projects start from ${site.startingPrice}. The exact price depends on what yours needs to do. Answer three quick questions and you get the scope, timeline and price in writing, usually within two business days.`,
  },
  {
    question: "Can I take M-Pesa on my site?",
    keywords: ["mpesa", "pesa", "payment", "pay", "paid", "card", "checkout", "store", "shop", "sell", "order", "bank"],
    answer:
      "Yes. M-Pesa, card and bank payments are part of Stores & payments, with receipts and order updates sent to your customer. It is quoted per project, so the next step is a short brief or a WhatsApp message.",
  },
  {
    question: "How would an AI assistant help my shop?",
    keywords: ["ai", "assistant", "chatbot", "bot", "whatsapp", "agent", "chat", "customers", "trained"],
    answer:
      "It is trained on your services, prices and FAQs and written in your brand’s voice. It answers customers on WhatsApp and on your website, and hands over to a person when it should. Setup is quoted, with a monthly running cost.",
  },
  {
    question: "How long does it take?",
    keywords: ["how long", "time", "timeline", "weeks", "when", "deadline", "fast", "quick", "soon", "days", "muda"],
    answer: `${buildTotals} Your written quote gives the timeline for your project.`,
  },
  {
    keywords: ["own", "owner", "ownership", "code", "domain", "handover", "rights"],
    answer: `${promises[1][0]}. ${promises[1][1]}`,
  },
  {
    keywords: ["care", "maintenance", "maintain", "support", "update", "after launch", "hosting", "monthly"],
    answer:
      "Care is optional and available exclusively for Vanto-built sites. It covers monitoring and maintenance, content updates, new pages and a monthly summary. Without a care plan, nothing is charged after launch.",
  },
  {
    keywords: ["hours", "open", "where", "location", "located", "based", "office", "nairobi", "ngong", "kenya", "language", "swahili", "english", "abroad", "worldwide"],
    answer: `The studio is in ${site.location} and works with clients worldwide. Hours are ${site.hours}, in ${site.languages}.`,
  },
  {
    keywords: ["person", "human", "someone", "call", "talk", "speak", "contact", "email", "phone", "number"],
    answer: `Use the Start a brief or WhatsApp button under this chat, or email ${site.email}. Replies come within two business days.`,
  },
  {
    keywords: ["services", "offer", "build", "website", "site", "make", "do"],
    answer:
      "We build websites, online stores with M-Pesa and card payments, and AI assistants for WhatsApp and web chat. We also offer optional care for sites we build. Each one is quoted after a short conversation.",
  },
  {
    keywords: ["hello", "hi", "hey", "habari", "mambo", "sasa", "niaje"],
    answer: "Hello. Ask about cost, payments, timelines or AI assistants and this demo will answer from its script.",
  },
];

/** Shown when no topic matches, so the demo never pretends to understand. */
export const askFallback =
  "This demo only has a few scripted answers, so it cannot answer that one. A real assistant is trained on the whole of your business. For this question, ask us on WhatsApp or start a brief below.";

/** What a client's assistant is trained on, shown as proof in the panel. */
export const askSources = ["Services", "Prices", "FAQs", "Tone of voice"] as const;

/**
 * The scripted reply to a message. Short keywords must match a whole word
 * ("ai" is not in "paid"); longer ones may start one ("payment" in "payments").
 */
export function askReply(message: string) {
  const exact = askTopics.find((topic) => topic.question === message);
  if (exact) return exact.answer;
  const text = ` ${message.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  let best: { score: number; answer: string } = { score: 0, answer: askFallback };
  for (const topic of askTopics) {
    const score = topic.keywords.filter((keyword) => text.includes(keyword.length < 4 ? ` ${keyword} ` : ` ${keyword}`)).length;
    if (score > best.score) best = { score, answer: topic.answer };
  }
  return best.answer;
}
