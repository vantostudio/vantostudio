import { Container } from "@/components/ui/Layout";
import { homeSteps } from "@/data/home";

export function HomeProcess() {
  return (
    <section aria-labelledby="process-title" className="surface-deep bg-ink py-[clamp(48px,6vw,76px)] text-paper">
      <Container>
        <h2 id="process-title" className="m-0 mb-8 font-sans text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.035em]">
          How we build your website
        </h2>
        <ol role="list" className="m-0 grid list-none gap-x-8 gap-y-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {homeSteps.map((step) => (
            <li key={step.number} className="border-t border-paper/30 pt-4">
              <span aria-hidden="true" className="text-sm font-medium text-accent tabular-nums">{step.number}</span>
              <h3 className="mt-2 mb-0 text-lg leading-snug font-semibold">{step.title}</h3>
              <p className="mt-2 mb-0 max-w-[44ch] text-[15px] leading-relaxed text-ink-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
