import { Container } from "@/components/ui/Layout";
import { Faq } from "./Faq";

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="bg-paper py-[clamp(48px,6vw,76px)] text-ink">
      <Container className="relative grid gap-x-[clamp(32px,6vw,96px)] gap-y-[clamp(28px,4vw,44px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div data-fade className="lg:sticky lg:top-[120px] lg:self-start">
          <h2 id="faq-title" className="m-0 font-sans text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight font-semibold tracking-[-0.035em]">Before we start</h2>
        </div>
        <Faq />
      </Container>
    </section>
  );
}
