import { WhatsAppMark } from "@/components/ui/BrandMarks";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Layout";
import { AskVanto } from "@/components/services/AskVanto";
import { CheckoutDemo } from "@/components/services/CheckoutDemo";
import { ButtonLink } from "@/components/ui/Button";
import { campaignLandingPages, promises, quoteSteps, services, standards } from "@/data/services";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, online stores with M-Pesa and card payments, AI assistants for WhatsApp and web chat, and ongoing care from Vanto.",
};

export default function ServicesPage() {
  return (
    <PageShell
      footerProps={{
        eyebrow: "NOT SURE WHICH?",
        headline: "Let’s figure it out together.",
        buttonLabel: "Start a project",
      }}
    >
      <PageHero
        eyebrow="SERVICES"
        note="04 SERVICES"
        lines={[<>Websites, stores <em className="text-accent">and support.</em></>]}
        intro={`Choose what you need to launch or improve. Projects start from ${site.startingPrice}, quoted in writing before any work starts.`}
        width="13ch"
      />
      <section className="pb-[clamp(56px,7.5vw,104px)]">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map(service => (
              <Link key={service.key} id={service.key} href={`/services/${service.key}`} className="group block scroll-mt-28 rounded-xl border border-paper-line bg-paper-card p-6 transition-colors hover:border-accent">
                <h2 className="text-xl font-semibold">{service.name} <span aria-hidden="true" className="text-accent">→</span></h2>
                <p className="my-3 max-w-[45ch] text-ink-muted">{service.description}</p>
                <p className="text-sm font-medium">{service.facts.time}</p>
              </Link>
            ))}
          </div>
          <Link href="/services/websites#campaign" className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            Planning a launch? {campaignLandingPages.name} →
          </Link>
          <div data-fade className="mt-[clamp(28px,4vw,44px)]">
            <p className="mb-4 font-mono text-[11px] tracking-[0.12em] text-paper/60">IN EVERY PROJECT</p>
            <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 text-sm text-paper/75 sm:grid-cols-2 lg:grid-cols-5">
              {standards.map((standard) => (
                <li key={standard} className="flex gap-2.5 border-t border-paper/14 pt-2.5">
                  <span className="text-accent" aria-hidden="true">✓</span>{standard}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <section id="try" className="scroll-mt-[90px] bg-paper py-[clamp(56px,7.5vw,104px)] text-ink">
        <Container>
          <div data-fade className="mb-[clamp(32px,5vw,56px)] max-w-[52ch]">
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-ink-faint">( TRY IT )</p>
            <h2 className="m-0 font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.02] tracking-[-0.025em]">Try two of them yourself.</h2>
          </div>
          <div className="grid gap-[clamp(16px,2.4vw,28px)] lg:grid-cols-2">
            <div data-fade className="min-w-0"><AskVanto /></div>
            <div data-fade className="min-w-0"><CheckoutDemo /></div>
          </div>
        </Container>
      </section>
      <section className="border-t border-paper-line bg-paper py-[clamp(56px,7.5vw,104px)] text-ink">
        <Container>
          <div data-fade className="mb-[clamp(32px,5vw,56px)] max-w-[52ch]">
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-ink-faint">( OUR PROMISES )</p>
            <h2 className="m-0 font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.02] tracking-[-0.025em]">Four promises, in writing.</h2>
          </div>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-[clamp(24px,3vw,44px)] p-0">
            {promises.map(([title, description], index) => (
              <li data-fade key={title} className="flex flex-col gap-3 border-t border-paper-line pt-[22px]">
                <span className="font-mono text-xs text-ink-faint">0{index + 1}</span>
                <h3 className="m-0 font-serif text-[clamp(22px,2.2vw,30px)] leading-[1.1] tracking-[-0.01em]">{title}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-ink-body">{description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section id="pricing" className="scroll-mt-[90px] border-t border-paper/12 bg-ink-soft py-[clamp(56px,7.5vw,104px)]">
        <Container>
          <div data-fade className="mb-[clamp(36px,5vw,60px)] max-w-[52ch]">
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-paper/60">( QUOTES )</p>
            <h2 className="m-0 font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.02] tracking-[-0.025em]">How pricing works.</h2>
            <p className="mt-5 mb-0 text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-paper/70">
              Projects start from {site.startingPrice}. The exact price depends on what yours involves, and you get it in writing after a short conversation.
            </p>
          </div>
          <ol className="m-0 grid list-none gap-[clamp(24px,4vw,56px)] p-0 md:grid-cols-3">
            {quoteSteps.map(([title, description], index) => (
              <li data-fade key={title} className="border-t border-paper/18 pt-5">
                <span className="font-mono text-[11px] tracking-[0.1em] text-paper/60">0{index + 1}</span>
                <h3 className="mt-6 mb-0 font-serif text-[clamp(24px,2.6vw,34px)] leading-[1.1] tracking-[-0.02em]">{title}</h3>
                <p className="mt-3 mb-0 max-w-[36ch] text-[15px] leading-[1.65] text-paper/65">{description}</p>
              </li>
            ))}
          </ol>
          <div data-fade className="mt-[clamp(36px,5vw,56px)]">
            <ButtonLink
              href={whatsappLink("Hello Vanto, I’d like a quote.")}
              target="_blank"
              variant="outline"
              size="lg"
              data-cursor="Chat"
              data-analytics-event="WhatsApp Handoff"
              data-analytics-location="services pricing"
              data-analytics-label="Quote"
            >
              <WhatsAppMark />
              Ask for a quote on WhatsApp ↗
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
