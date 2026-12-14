import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppMark } from "@/components/ui/BrandMarks";
import { whatsappLink } from "@/data/site";

export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="md:grid md:grid-cols-[1.2fr_1fr] md:items-end md:gap-x-12">
      <h1 id="home-title" className="m-0 max-w-[22ch] text-balance font-sans text-[clamp(2rem,3.7vw,2.85rem)] leading-[1.09] font-semibold tracking-[-0.035em]">
        We design websites and online stores <span className="font-serif font-normal italic">for businesses in Kenya.</span>
      </h1>
      <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-muted">
        From our studio in Ngong, we build sites where your customers can book a service, pay with M-Pesa or cards, and reach you on WhatsApp.
      </p>
      <div className="mt-5 md:col-start-2 flex flex-wrap items-center gap-x-5 gap-y-2">
        <ButtonLink
          href="/contact"
          data-analytics-event="Contact Clicked"
          data-analytics-location="home hero"
          data-analytics-label="Start a project"
          className="min-h-11"
        >
          Start a project
        </ButtonLink>
        <ButtonLink
          href={whatsappLink("Hello Vanto, I’d like to discuss my website.")}
          target="_blank"
          variant="text"
          size="sm"
          data-analytics-event="WhatsApp Handoff"
          data-analytics-location="home hero"
          data-analytics-label="Quick WhatsApp chat"
          className="min-h-11"
        >
          <WhatsAppMark />
          WhatsApp
        </ButtonLink>
      </div>
    </section>
  );
}
