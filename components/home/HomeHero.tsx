import { WhatsAppMark } from "@/components/ui/BrandMarks";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/data/site";
import { HeroBackdrop } from "./HeroBackdrop";

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden py-[clamp(116px,14vh,160px)]">
      <HeroBackdrop />
      <Container className="relative z-10">
        <p data-hero-fade className="mt-0 mb-[clamp(28px,5vh,56px)] font-mono text-xs tracking-[0.08em] text-paper/50">
          DESIGN STUDIO · NAIROBI · WORKING WORLDWIDE
        </p>
        <h1 className="m-0 font-serif text-[clamp(48px,10.5vw,168px)] leading-[0.92] tracking-[-0.035em]">
          <span data-line><span data-line-inner>Websites that make</span></span>
          <span data-line><span data-line-inner>good businesses <em className="text-accent">easier</em></span></span>
          <span data-line><span data-line-inner>to choose.</span></span>
        </h1>
        <div data-hero-fade className="mt-[clamp(32px,5vh,60px)] flex flex-wrap items-end justify-between gap-[clamp(24px,4vw,56px)]">
          <p className="m-0 max-w-[42ch] text-[clamp(16px,1.5vw,20px)] leading-[1.6] text-paper/88">
            Vanto turns valuable but hard-to-explain offers into clear websites that make it easy to
            enquire, book, or buy.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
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
              data-analytics-event="Work Gallery Opened"
              data-analytics-location="home hero"
              href="#work"
              variant="text"
              className="min-h-11 text-base"
            >
              See selected work →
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
      </Container>
      <div data-hero-fade className="absolute bottom-[26px] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-paper/50 max-md:hidden">
        <span className="font-mono text-[11px] tracking-[0.14em]">SCROLL</span>
        <span className="h-10 w-px bg-gradient-to-b from-ink-faint to-transparent" />
      </div>
    </section>
  );
}
