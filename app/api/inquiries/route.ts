import { track } from "@vercel/analytics/server";
import { returningCare, canAddCare, needOptions, timeOptions } from "@/data/contact";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type Inquiry = {
  careRequested: boolean;
  need: string;
  timeline: string;
  name: string;
  method: string;
  contact: string;
  message?: string;
  reference?: string;
  website?: string;
};

const limits = {
  need: 80,
  timeline: 80,
  name: 100,
  method: 20,
  contact: 180,
  message: 3000,
  reference: 80,
} as const;

function clean(value: unknown, limit: number) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function parseInquiry(value: unknown): Inquiry | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  const inquiry = {
    need: clean(input.need, limits.need),
    careRequested: input.careRequested === true && canAddCare(clean(input.need, limits.need)),
    timeline: clean(input.timeline, limits.timeline),
    name: clean(input.name, limits.name),
    method: clean(input.method, limits.method) || "Email",
    contact: clean(input.contact, limits.contact),
    message: clean(input.message, limits.message),
    reference: clean(input.reference, limits.reference),
    website: clean(input.website, 200),
  };

  const valid =
    (needOptions.includes(inquiry.need) || inquiry.need === returningCare)
    && timeOptions.some((item) => item === inquiry.timeline)
    && inquiry.name.length >= 2
    && inquiry.contact.length >= 5;

  // Only a real project name is passed on; anything else is dropped rather
  // than failing an otherwise valid enquiry.
  if (!projects.some((project) => project.name === inquiry.reference)) inquiry.reference = "";

  return valid ? inquiry : null;
}

function formatInquiry(inquiry: Inquiry) {
  return [
    "New project enquiry",
    "",
    `Name: ${inquiry.name}`,
    `Preferred contact: ${inquiry.method}`,
    `${inquiry.method}: ${inquiry.contact}`,
    `Needs: ${inquiry.need}`,
    `Timeline: ${inquiry.timeline}`,
    ...(inquiry.careRequested ? ["Ongoing care: include in quote"] : []),
    ...(inquiry.reference ? [`Reference project: ${inquiry.reference}`] : []),
    inquiry.message ? `\nAdditional notes:\n${inquiry.message}` : "",
  ].join("\n");
}

export async function POST(request: Request) {
  const inquiry = parseInquiry(await request.json().catch(() => null));
  if (!inquiry) {
    return Response.json({ error: "Please check the project details and try again." }, { status: 400 });
  }

  // Quietly accept bot submissions caught by the honeypot.
  if (inquiry.website) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  // Only an address can be replied to; a WhatsApp number would bounce.
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.contact)
    ? inquiry.contact
    : undefined;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject: `Project enquiry — ${inquiry.name} — ${inquiry.need} (reply on ${inquiry.method})`,
      text: formatInquiry(inquiry),
    }),
  });

  if (!response.ok) {
    return Response.json({ error: "The enquiry could not be delivered." }, { status: 502 });
  }

  await track(
    "Enquiry Completed",
    {
      replyMethod: inquiry.method,
      need: inquiry.need,
    },
    { request },
  ).catch(() => undefined);

  return Response.json({ ok: true });
}
