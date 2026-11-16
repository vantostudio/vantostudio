import { Container } from "@/components/ui/Layout";
import { Faq } from "./Faq";

export function HomeFaq() {
  return (
    <section className="relative bg-paper py-[clamp(56px,7.5vw,104px)] text-ink">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(96px,18vh,200px)] bg-gradient-to-b from-ink-soft to-transparent" aria-hidden="true" />
      <Container className="relative grid gap-x-[clamp(32px,6vw,96px)] gap-y-[clamp(28px,4vw,44px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div data-fade className="lg:sticky lg:top-[120px] lg:self-start">
          <p className="mb-[18px] font-mono text-xs tracking-[0.14em] text-ink-faint">( GOOD TO KNOW )</p>
          <h2 className="m-0 max-w-[14ch] font-serif text-[clamp(34px,4.4vw,60px)] leading-[1.04] tracking-[-0.025em]">Questions people ask before they start.</h2>
        </div>
        <Faq />
      </Container>
    </section>
  );
}
