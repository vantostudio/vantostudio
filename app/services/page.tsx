import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Layout";
import { AskVanto } from "@/components/services/AskVanto";
import { CheckoutDemo } from "@/components/services/CheckoutDemo";
import { ButtonLink } from "@/components/ui/Button";
import { quoteSteps, services, standards } from "@/data/services";
import { whatsappLink } from "@/data/site";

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
        buttonLabel: "Start a brief",
      }}
    >
      <PageHero
        eyebrow="SERVICES"
        note="04 WAYS WE HELP"
        lines={[<>Be found. Get paid.</>, <>Answer <em className="text-accent">faster.</em></>]}
        intro="Four things we build and look after. Take one, or have them work together."
        width="13ch"
      />
      <section className="pb-[clamp(72px,10vw,140px)]">
        <Container>
          <div className="border-t border-paper/14">
            {services.map((service) => (
              <article
                data-fade
                id={service.key}
                key={service.key}
                className="grid scroll-mt-[110px] gap-[clamp(22px,4vw,52px)] border-b border-paper/14 py-[clamp(32px,5vw,64px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]"
              >
                <div className="flex gap-[clamp(14px,3vw,36px)]">
                  <span className="pt-2 font-mono text-[13px] text-paper/60">{service.number}</span>
                  <div className="min-w-0">
                    <h2 className="m-0 font-serif text-[clamp(30px,4vw,54px)] leading-[1.02] tracking-[-0.02em]">{service.name}</h2>
                    <p className="mt-4 max-w-[44ch] text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-paper/70">{service.description}</p>
                    <p className="mt-6 mb-0 font-mono text-[11px] tracking-[0.1em] text-paper/60 uppercase">{service.price}</p>
                    <Link
                      href={`/contact?need=${service.key}`}
                      data-cursor="Start"
                      data-analytics-event="Contact Clicked"
                      data-analytics-location="services"
                      data-analytics-label={service.name}
                      className="mt-4 inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper hover:border-paper"
                    >
                      Get a quote →
                    </Link>
                    {(service.key === "stores" || service.key === "assistants") && (
                      <a href="#try" data-cursor="Try" className="mt-4 ml-6 inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper hover:border-paper">
                        See it work ↓
                      </a>
                    )}
                  </div>
                </div>
                <ul className="m-0 flex list-none flex-col justify-center gap-3 border-t border-paper/14 p-0 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-[clamp(24px,4vw,48px)]">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-[1.5] text-paper/75">
                      <span className="text-paper/55">—</span>{item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <ul data-fade className="mt-[clamp(28px,4vw,44px)] mb-0 flex list-none flex-wrap gap-x-7 gap-y-2.5 p-0 text-sm text-paper/65">
            <li className="font-mono text-[11px] tracking-[0.12em] text-paper/60">IN EVERY PROJECT</li>
            {standards.map((standard) => (
              <li key={standard}>{standard}</li>
            ))}
          </ul>
        </Container>
      </section>
      <section id="try" className="scroll-mt-[90px] bg-paper py-[clamp(64px,9vw,120px)] text-ink">
        <Container>
          <div data-fade className="mb-[clamp(32px,5vw,56px)] max-w-[52ch]">
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-ink-faint">( TRY IT )</p>
            <h2 className="m-0 font-serif text-[clamp(32px,4.5vw,62px)] leading-[1.02] tracking-[-0.025em]">See two of them working.</h2>
          </div>
          <div className="grid gap-[clamp(16px,2.4vw,28px)] lg:grid-cols-2">
            <div data-fade className="min-w-0"><AskVanto /></div>
            <div data-fade className="min-w-0"><CheckoutDemo /></div>
          </div>
        </Container>
      </section>
      <section id="pricing" className="scroll-mt-[90px] border-t border-paper/12 bg-ink-soft py-[clamp(64px,9vw,120px)]">
        <Container>
          <div data-fade className="mb-[clamp(36px,5vw,60px)] max-w-[52ch]">
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-paper/60">( PRICING )</p>
            <h2 className="m-0 font-serif text-[clamp(32px,4.5vw,62px)] leading-[1.02] tracking-[-0.025em]">A quote, not a checkout.</h2>
            <p className="mt-5 mb-0 text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-paper/70">
              Every project is priced on what it actually involves, so the number comes after a short conversation.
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
              Ask for a quote on WhatsApp ↗
            </ButtonLink>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
