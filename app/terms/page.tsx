import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Layout";
import { mailto, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "How working with Vanto works: quotes, price, payment, ownership and what happens after launch.",
};

const link = "tap border-b border-paper/40 pb-0.5 text-paper hover:text-accent";

const sections: { heading: string; body: ReactNode }[] = [
  {
    heading: "The quote is the agreement",
    body: (
      <>
        Every project starts with a written quote that sets out the scope, the timeline
        and the price. Work begins once you accept it in writing; a reply on WhatsApp or
        email counts. Where a quote says something different from this page, the quote
        applies.
      </>
    ),
  },
  {
    heading: "Price and changes",
    body: (
      <>
        The price is fixed for the scope in your quote. If you ask for something outside
        it, we quote that separately and only start once you agree. Payment amounts and
        dates are set out in the quote.
      </>
    ),
  },
  {
    heading: "What we need from you",
    body: (
      <>
        Your words, images, account access and feedback, at the times agreed. If they
        arrive late, the timeline moves by the same amount.
      </>
    ),
  },
  {
    heading: "Costs paid to others",
    body: (
      <>
        Some things are paid to other companies rather than to {site.name}, such as a
        domain name, hosting, payment provider fees and the running cost of an AI
        assistant. They are listed in your quote before you agree to anything.
      </>
    ),
  },
  {
    heading: "Ownership",
    body: (
      <>
        Once the project is paid in full, the code, design, domain and accounts are
        yours, in your name, and handed over at launch. Unless you ask us not to, we may
        show the finished work in our showcase.
      </>
    ),
  },
  {
    heading: "After launch",
    body: (
      <>
        Nothing is charged after launch unless you choose a care plan. Monthly care is available for Vanto-built sites and quoted separately.
      </>
    ),
  },
  {
    heading: "This website",
    body: (
      <>
        Projects marked as concepts are the studio&rsquo;s own designs, not client work.
        The checkout and chat on the services page are demos: no payment is taken and
        nothing is ordered. How your details are handled is on the{" "}
        <Link href="/privacy" className={link}>privacy page</Link>. These terms follow the
        laws of Kenya. Questions go to{" "}
        <a href={mailto} className={link}>{site.email}</a>.
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <PageShell footerProps={{ eyebrow: "STILL HERE?", headline: "Let’s talk about the project." }}>
      <PageHero
        eyebrow="TERMS"
        note="PLAIN LANGUAGE"
        lines={[<>How working</>, <>together <em className="text-accent">works.</em></>]}
        intro="The short version of what you can expect from us, and what we need from you."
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
            <Link
              href="/contact"
              data-cursor="Start"
              data-analytics-event="Contact Clicked"
              data-analytics-location="terms page"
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
