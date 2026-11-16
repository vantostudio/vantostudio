import { Container } from "@/components/ui/Layout";
import { homeSteps } from "@/data/home";

export function HomeProcess() {
  return (
    <section data-pin-section className="bg-ink-soft text-paper">
      <div data-pin-viewport className="flex flex-col justify-center overflow-hidden py-[clamp(56px,7.5vw,104px)] md:motion-safe:min-h-svh">
        <Container className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 max-w-[16ch] font-serif text-[clamp(32px,4.5vw,64px)] leading-[1.05] tracking-[-0.025em]">
            How a project runs, from first conversation to launch.
          </h2>
          <span className="font-mono text-xs tracking-[0.12em] text-paper/60">
            <span className="md:hidden">( SWIPE TO EXPLORE → )</span>
            <span className="hidden md:inline">( SCROLL TO EXPLORE → )</span>
          </span>
        </Container>
        <div
          data-pin-window
          className="w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] md:overflow-x-hidden md:snap-none [&::-webkit-scrollbar]:hidden"
        >
          <div data-pin-track className="flex w-max gap-[clamp(20px,3vw,40px)] px-[clamp(20px,5vw,56px)]">
            {homeSteps.map((step) => (
              <article key={step.number} className="flex min-h-[clamp(300px,42vh,400px)] w-[clamp(300px,44vw,580px)] shrink-0 snap-center flex-col rounded-3xl border border-paper/10 bg-ink p-[clamp(28px,3.5vw,52px)] md:snap-align-none">
                <span className="font-serif text-[clamp(64px,8vw,120px)] leading-none text-paper/40">{step.number}</span>
                <div className="mt-auto flex flex-col gap-3.5 pt-8">
                  <h3 className="m-0 text-[clamp(22px,2.4vw,32px)] font-semibold">{step.title}</h3>
                  <p className="m-0 max-w-[40ch] text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-paper/70">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
