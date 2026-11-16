import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Layout";
import { mailto, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Vanto collects when you send a project brief, why, and how to have it removed.",
};

const sections: { heading: string; body: ReactNode }[] = [
  {
    heading: "What is collected",
    body: (
      <>
        Only what you put in the project brief: your name, an email address or WhatsApp
        number, what you need, your timeline, and any notes you add. What appears in the
        summary is exactly what is sent.
      </>
    ),
  },
  {
    heading: "How it is used",
    body: (
      <>
        Only to reply to your enquiry and discuss the work. It is not sold, not shared
        for anyone else&rsquo;s purposes, not added to a mailing list, and not used for
        advertising.
      </>
    ),
  },
  {
    heading: "Who handles it",
    body: (
      <>
        {site.name}, the company that hosts this site, and the email service that
        delivers the brief to us. If you choose WhatsApp instead, the summary is prepared
        on your device and nothing is sent until you press send there, where
        WhatsApp&rsquo;s own terms apply.
      </>
    ),
  },
  {
    heading: "Analytics and your browser",
    body: (
      <>
        Page views and a few anonymous actions, such as opening a project or sending a
        brief, are counted without cookies and without your name, contact details or
        answers. While you fill in the brief, your answers are saved in your own browser
        so a refresh does not lose them; they are cleared when you send it. The chat on
        the services page is a demo that runs in your browser, and what you type there is
        not sent or stored.
      </>
    ),
  },
  {
    heading: "How long, and your choices",
    body: (
      <>
        Enquiries are kept while the conversation is useful, normally no more than two
        years, and project records for as long as tax and accounting rules require. You
        can ask for a copy, a correction or deletion at any time: email{" "}
        <a href={mailto} className="tap border-b border-paper/40 pb-0.5 text-paper hover:text-accent">
          {site.email}
        </a>{" "}
        and it is done within thirty days.
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <PageShell footerProps={{ eyebrow: "STILL HERE?", headline: "Let’s talk about the project." }}>
      <PageHero
        eyebrow="PRIVACY"
        note="PLAIN LANGUAGE"
        lines={[<>What happens</>, <>to what you <em className="text-accent">send.</em></>]}
        intro="What this site collects, why, and how to have it removed."
        width="13ch"
      />
      <section className="pb-[clamp(56px,7.5vw,104px)]">
        <Container>
          <div className="max-w-[68ch] border-t border-paper/14">
            {sections.map((section) => (
              <article data-fade key={section.heading} className="border-b border-paper/14 py-[clamp(28px,4vw,44px)]">
                <h2 className="m-0 font-serif text-[clamp(24px,3vw,38px)] leading-[1.1] tracking-[-0.02em]">
                  {section.heading}
                </h2>
                <p className="mt-4 mb-0 text-[clamp(15px,1.3vw,18px)] leading-[1.7] text-paper/70">
                  {section.body}
                </p>
              </article>
            ))}
            <p className="mt-8 font-mono text-[11px] tracking-[0.1em] text-paper/45">LAST UPDATED — NOVEMBER 2026</p>
            <Link href="/terms" data-cursor="Read" className="tap mt-6 mr-7 inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper">
              Read the terms →
            </Link>
            <Link
              href="/contact"
              data-cursor="Start"
              data-analytics-event="Contact Clicked"
              data-analytics-location="privacy page"
              data-analytics-label="Start a project"
              className="tap mt-6 inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper"
            >
              Start a project →
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
