import Link from "next/link";
import { WhatsAppMark } from "@/components/ui/BrandMarks";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectMotion } from "@/components/work/ProjectMotion";
import { kindLabels, projects } from "@/data/projects";
import { whatsappLink } from "@/data/site";
import { HeroBackdrop } from "./HeroBackdrop";

/** The project shown beside the headline: the first in the showcase, so client work leads. */
const lead = projects[0];

export function HomeHero() {
  return (
    <section className="relative isolate flex flex-col justify-center overflow-hidden pt-[clamp(116px,14vh,160px)] pb-[clamp(72px,10vh,128px)] lg:min-h-svh">
      <HeroBackdrop />
      {/* Melts the hero into the work below, so the two surfaces never meet at a hard edge. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[clamp(140px,26vh,280px)] bg-gradient-to-b from-transparent to-paper" aria-hidden="true" />
      <Container className="relative z-10 grid items-center gap-x-[clamp(32px,5vw,72px)] gap-y-[clamp(36px,6vw,56px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
        <div>
          <p data-hero-fade className="mt-0 mb-[clamp(20px,3vh,36px)] font-mono text-xs tracking-[0.08em] text-paper/50">
            WEBSITES · PAYMENTS · AI ASSISTANTS
          </p>
          <h1 className="m-0 font-serif text-[clamp(44px,6.2vw,86px)] leading-[0.95] tracking-[-0.035em]">
            <span data-line><span data-line-inner>Websites that make</span></span>
            <span data-line><span data-line-inner>good businesses</span></span>
            <span data-line><span data-line-inner><em className="pr-[0.06em] text-accent">easier</em>&nbsp;to choose.</span></span>
          </h1>
          <p data-hero-fade className="mt-[clamp(22px,3vh,36px)] mb-0 max-w-[42ch] text-[clamp(16px,1.4vw,19px)] leading-[1.6] text-paper/88">
            A Nairobi studio building websites, online stores with M-Pesa and card payments, and AI
            assistants that answer your customers.
          </p>
          <div data-hero-fade className="mt-[clamp(24px,3.5vh,40px)] flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <ButtonLink
              data-magnetic
              data-cursor="Talk"
              data-analytics-event="Contact Clicked"
              data-analytics-location="home hero"
              data-analytics-label="Start a project"
              href="/contact"
              variant="primary"
              size="lg"
              className="transition-transform duration-300"
            >
              Start a project
            </ButtonLink>
            <ButtonLink
              data-cursor="View"
              data-analytics-event="Services Opened"
              data-analytics-location="home hero"
              href="/services"
              variant="text"
              className="min-h-11 text-base"
            >
              See our services →
            </ButtonLink>
            <ButtonLink
              data-cursor="Chat"
              data-analytics-event="WhatsApp Handoff"
              data-analytics-location="home hero"
              data-analytics-label="Quick WhatsApp chat"
              href={whatsappLink("Hello Vanto, I’d like to discuss my website.")}
              target="_blank"
              variant="outline"
              size="sm"
              className="min-h-11 sm:hidden"
            >
              <WhatsAppMark />
              Quick WhatsApp chat ↗
            </ButtonLink>
          </div>
        </div>
        {/* Real work beside the claim: the lead project, playing. */}
        <Link
          data-hero-fade
          href={`/work/${lead.slug}`}
          data-cursor="View"
          data-analytics-event="Work Clicked"
          data-analytics-location="home hero"
          data-analytics-project={lead.name}
          className="group block"
        >
          <div className="relative">
            {/* A second sheet behind the frame gives it depth without a heavy shadow. */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[20px] border border-accent/25 bg-paper/40 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4" aria-hidden="true" />
            <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-paper-deep ring-1 ring-paper-edge/70 shadow-[0_30px_70px_-30px_rgba(23,50,43,.45)]">
              <ProjectMotion video={lead.video} poster={lead.image} alt={lead.imageAlt} sizes="(max-width: 1024px) calc(100vw - 40px), 560px" anchor="object-left-top" />
            </div>
          </div>
          <p className="mt-6 mb-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono text-[11px] tracking-[0.1em] text-paper/60 uppercase">
            <span><span className="text-paper">{lead.name}</span> · {kindLabels[lead.kind]}</span>
            <span className="text-accent">See the project →</span>
          </p>
        </Link>
      </Container>
      <div data-hero-fade className="absolute bottom-[26px] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-paper/50 max-lg:hidden">
        <span className="font-mono text-[11px] tracking-[0.14em]">SCROLL</span>
        <span className="h-10 w-px bg-gradient-to-b from-ink-faint to-transparent" />
      </div>
    </section>
  );
}
