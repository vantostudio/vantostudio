import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Layout";
import { AskVanto } from "@/components/services/AskVanto";
import { CheckoutDemo } from "@/components/services/CheckoutDemo";
import { WhatsAppMark } from "@/components/ui/BrandMarks";
import { ButtonLink } from "@/components/ui/Button";
import { promises, quoteSteps, services, standards } from "@/data/services";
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
        lines={[<>Four services.</>, <>One <em className="text-accent">team.</em></>]}
        intro={`Four things we build and look after. Take one, or have them work together. Projects start from ${site.startingPrice}, quoted in writing before any work starts.`}
        width="13ch"
      />
      <section className="pb-[clamp(56px,7.5vw,104px)]">
        <Container>
          {/* The page is long now, so the four services are one tap away. */}
          <nav data-fade aria-label="Services on this page" className="mb-[clamp(28px,4vw,44px)] flex flex-wrap gap-2.5">
            {services.map((service) => (
              <a key={service.key} href={`#${service.key}`} data-cursor="View" className="rounded-full border border-paper/22 px-4 py-2.5 text-sm font-medium text-paper/85 hover:border-accent hover:text-accent">
                <span className="mr-2 font-mono text-[11px] text-paper/55">{service.number}</span>{service.name}
              </a>
            ))}
          </nav>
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
                    <p className="mt-4 mb-0 max-w-[30ch] font-serif text-[clamp(20px,2vw,26px)] leading-[1.25] tracking-[-0.01em] text-paper/90">{service.description}</p>
                    <p className="mt-4 mb-0 max-w-[50ch] text-[clamp(15px,1.2vw,17px)] leading-[1.7] text-paper/70">{service.pitch}</p>
                    <Link
                      href={`/contact?need=${service.key}`}
                      data-cursor="Start"
                      data-analytics-event="Contact Clicked"
                      data-analytics-location="services"
                      data-analytics-label={service.name}
                      className="tap mt-6 inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper hover:border-paper"
                    >
                      Get a quote →
                    </Link>
                    {(service.key === "stores" || service.key === "assistants") && (
                      <a href="#try" data-cursor="Try" className="tap mt-6 ml-6 inline-flex border-b-[1.5px] border-paper/40 pb-1 text-[15px] font-semibold text-paper hover:border-paper">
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
                <dl className="m-0 grid gap-x-[clamp(20px,3vw,40px)] gap-y-5 rounded-[18px] bg-paper/4 p-[clamp(18px,2.4vw,28px)] sm:grid-cols-[minmax(0,1.2fr)_minmax(0,.7fr)_minmax(0,1.4fr)] md:col-span-2">
                  {[
                    ["GOOD FOR", service.facts.suits],
                    ["TYPICAL TIME", service.facts.time],
                    ["YOU END UP WITH", service.facts.result],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-mono text-[11px] tracking-[0.14em] text-paper/55">{label}</dt>
                      <dd className="mt-2 mb-0 text-[15px] leading-[1.55] text-paper/85">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="m-0 text-[15px] leading-[1.6] text-paper/70 md:col-span-2">
                  A question about {service.name === "AI assistants" ? service.name : service.name.toLowerCase()}?{" "}
                  <a
                    href={whatsappLink(`Hello Vanto, I have a question about ${service.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Chat"
                    data-analytics-event="WhatsApp Handoff"
                    data-analytics-location="services question"
                    data-analytics-label={service.name}
                    className="tap border-b-[1.5px] border-paper/40 pb-0.5 font-semibold whitespace-nowrap text-paper hover:border-paper"
                  >
                    <WhatsAppMark className="mr-1.5 inline size-4 align-[-3px]" />Ask on WhatsApp ↗
                  </a>{" "}
                  or{" "}
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Question about ${service.name}`)}`}
                    data-analytics-event="Email Handoff"
                    data-analytics-location="services question"
                    data-analytics-label={service.name}
                    className="tap border-b-[1.5px] border-paper/40 pb-0.5 font-semibold whitespace-nowrap text-paper hover:border-paper"
                  >
                    send an email
                  </a>
                  .
                </p>
              </article>
            ))}
          </div>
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
