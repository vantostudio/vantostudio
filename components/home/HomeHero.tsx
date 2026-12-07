import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppMark } from "@/components/ui/BrandMarks";
import { Container } from "@/components/ui/Layout";
import { whatsappLink } from "@/data/site";

export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="bg-paper pt-[clamp(112px,14vw,148px)] pb-9 sm:pb-11">
      <Container>
        <p className="m-0 mb-4 flex items-center gap-2.5 text-sm font-semibold text-ink-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          Web design &amp; development studio
        </p>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <h1 id="home-title" className="m-0 max-w-[19ch] font-sans text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-balance">
            We build websites that <span className="text-accent">make business easier.</span>
          </h1>
          <p className="m-0 max-w-[42ch] text-base leading-relaxed text-ink-muted lg:pb-0.5">
            From Kenya, we design and build business websites, online stores that take M-Pesa and cards,
            and AI assistants that answer customers on WhatsApp and your site.
          </p>
        </div>
        <div className="mt-6 grid grid-cols-2 items-center gap-2 sm:flex sm:gap-4">
          <ButtonLink
            href="/contact"
            data-analytics-event="Contact Clicked"
            data-analytics-location="home hero"
            data-analytics-label="Start a project"
            className="min-h-11"
          >
            Start a project
          </ButtonLink>
          <ButtonLink href="#work" variant="text" className="max-sm:hidden">
            See selected work <span aria-hidden="true">↓</span>
          </ButtonLink>
          <ButtonLink
            href={whatsappLink("Hello Vanto, I’d like to discuss my website.")}
            target="_blank"
            variant="outline"
            size="sm"
            data-analytics-event="WhatsApp Handoff"
            data-analytics-location="home hero"
            data-analytics-label="Quick WhatsApp chat"
            className="min-h-11 sm:hidden"
          >
            <WhatsAppMark />
            WhatsApp
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
