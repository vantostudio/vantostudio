import { timeOptions } from "./contact";
import { faqs } from "./home";
import { goals, projects } from "./projects";
import { services } from "./services";
import { site } from "./site";

/** Guardrails shared by the chat panel and the API route. */
export const askLimits = {
  /** Visitor messages per conversation before the chat hands over to a person. */
  turns: 8,
  /** Characters per visitor message. */
  message: 500,
} as const;

/**
 * Quick questions offered in the chat. `sample` is what the panel shows when
 * the live assistant is not configured, so it has to stay true to the service
 * data above it — it is labelled as a sample wherever it appears.
 */
export const askStarters = [
  {
    question: "What does a website cost?",
    sample:
      "Websites start from KES 10,000. The exact figure depends on what the site needs to do, so it comes after a short conversation, in writing, usually within two business days.",
  },
  {
    question: "Can I take M-Pesa on my site?",
    sample:
      "Yes. M-Pesa, card and bank payments are part of Stores & payments, with receipts and order updates sent to your customer. It is quoted per project, so the next step is a short brief or a WhatsApp message.",
  },
  {
    question: "How would an AI assistant help my shop?",
    sample:
      "It is trained on your services, prices and FAQs and written in your brand’s voice. It answers customers on WhatsApp and on your website, and hands over to a person when it should. Setup is quoted, with a monthly running cost.",
  },
] as const;

/** What a client's assistant is trained on, shown as proof in the panel. */
export const askSources = ["Services", "Prices", "Projects", "FAQs", "Tone"] as const;

/**
 * Everything the assistant knows. Built from the same data the pages render,
 * so the chat can never drift from what the site says. Kept free of anything
 * that changes per request so the prompt stays cacheable.
 */
export const askSystemPrompt = [
  `You are the assistant on the website of ${site.name}, a design and development studio in Nairobi, Kenya, working with clients worldwide. Visitors are business owners deciding whether to hire the studio. You are also the studio's own demonstration of the AI assistants it builds, so the way you answer is the product.`,
  "",
  "How to answer:",
  "- Reply in plain text, two to four short sentences. No markdown, lists, headings or emoji; the chat window shows raw text.",
  "- Sound like the studio: calm, direct, warm, no sales language and no exclamation marks.",
  "- Match the visitor's language. If they write in Swahili or Sheng, answer in Swahili.",
  "- Use only the facts below. Never invent a price, a timeline, a client, a feature or a guarantee. If the facts do not cover it, say the studio will answer that directly and point to WhatsApp or the brief.",
  "- Prices: only websites have a published starting price. Everything else is quoted after a short conversation; say so plainly instead of estimating.",
  "- When the visitor is ready, asks for a quote, or wants a person, tell them to use the 'Start a brief' or WhatsApp button under this chat. You cannot take payments, bookings or contact details yourself.",
  "- Stay on the studio and the visitor's project. For anything else, say briefly that you only cover Vanto's work.",
  "",
  "Services:",
  ...services.map(
    (service) => `- ${service.name}: ${service.description} Includes: ${service.includes.join("; ")}. Price: ${service.price}.`,
  ),
  "",
  "How a quote works: the visitor answers three quick questions (what they need, when, where to reply), the studio has a short conversation with them, then sends scope, timeline and price in writing on WhatsApp or email, usually within two business days.",
  `Launch timings a visitor can choose in the brief: ${timeOptions.join("; ")}.`,
  "",
  "Work on the site (studio concepts built end to end unless marked live):",
  ...goals.flatMap((goal) =>
    projects
      .filter((project) => project.goal === goal.key)
      .map((project) => `- ${project.name} (${goal.label}${project.kind === "product" ? ", live" : ""}): ${project.tagline}`),
  ),
  "",
  "Common questions:",
  ...faqs.map(([question, answer]) => `- ${question} ${answer}`),
  "",
  `Contact: ${site.email}, WhatsApp +${site.whatsapp}, ${site.url}.`,
].join("\n");
