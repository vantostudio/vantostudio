import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Layout";
import { ProcessVisual } from "@/components/about/ProcessVisual";
import { buildSteps, buildTotals, values } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description: "Vanto is a team of developers in Nairobi building websites, online stores and AI assistants, from strategy through launch.",
};

export default function AboutPage() {
  return (
    <PageShell footerProps={{ headline: "Let’s build something you’re proud to share." }}>
      <PageHero
        eyebrow="ABOUT"
        note="NAIROBI · WORKING WORLDWIDE"
        lines={[<>Strategy, design</>, <>and build, <em className="text-accent">one team.</em></>]}
        width="15ch"
      />
      <section className="pb-[clamp(56px,7.5vw,104px)]">
        <Container className="grid items-start gap-x-[clamp(36px,6vw,88px)] gap-y-6 border-t border-paper/14 pt-[clamp(28px,4vw,44px)] md:grid-cols-2">
          <p data-fade className="m-0 max-w-[20ch] font-serif text-[clamp(28px,3.6vw,50px)] leading-[1.14] tracking-[-0.02em]">
            A team of developers in Nairobi, working across strategy, design and build.
          </p>
          <p data-fade className="m-0 max-w-[48ch] text-[clamp(15px,1.3vw,18px)] leading-[1.7] text-paper/70 md:pt-2">
            The people you talk to are the people who build your website, store or assistant. Nothing is passed between agencies, so what you asked for is what gets built.
          </p>
        </Container>
      </section>
      <section className="bg-paper py-[clamp(56px,7.5vw,104px)] text-ink">
        <Container>
          <p data-fade className="mb-[clamp(32px,4vw,52px)] font-mono text-xs tracking-[0.14em] text-ink-faint">( OUR PRINCIPLES )</p>
          <div className="grid gap-[clamp(24px,3vw,44px)] md:grid-cols-3">
            {values.map(([number, title, description]) => (
              <article data-fade key={number} className="flex flex-col gap-3 border-t border-paper-line pt-[22px]">
                <span className="font-mono text-xs text-ink-faint">{number}</span>
                <h3 className="m-0 font-serif text-[clamp(22px,2.2vw,30px)] tracking-[-0.01em]">{title}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-ink-body">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t border-paper-line bg-paper py-[clamp(56px,7.5vw,104px)] text-ink">
        <Container>
          <div data-fade className="mb-[clamp(40px,5vw,64px)] max-w-[56ch]">
            <p className="mb-[18px] font-mono text-xs tracking-[0.14em] text-ink-faint">( BEHIND THE BUILD )</p>
            <h2 className="m-0 font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] tracking-[-0.02em]">Four stages, every project.</h2>
            <p className="mt-5 mb-0 text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-ink-body">{buildTotals}</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-[clamp(18px,2.5vw,28px)]">
            {buildSteps.map(([number, slot, title, description, duration]) => (
              <article data-fade key={number} className="flex flex-col gap-3.5">
                <p className="m-0 flex items-baseline justify-between gap-3 border-t border-paper-line pt-3.5 font-mono text-[11px] tracking-[0.08em] text-ink-faint uppercase">
                  <span>{number}</span>
                  <span className="text-ink-body">{duration}</span>
                </p>
                <h3 className="m-0 text-[19px] font-semibold">{title}</h3>
                <p className="m-0 text-sm leading-[1.6] text-ink-body">{description}</p>
                <div className="mt-auto aspect-[4/3] overflow-hidden rounded-2xl border border-paper-line bg-paper-deep">
                  <ProcessVisual step={slot} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-ink py-[clamp(56px,7.5vw,104px)] text-center text-paper">
        <div className="mx-auto max-w-[1000px] px-[clamp(20px,5vw,56px)]">
          <p data-fade className="mb-7 font-mono text-xs tracking-[0.14em] text-paper/60">( AFTER LAUNCH )</p>
          <p data-fade className="m-0 font-serif text-[clamp(26px,4vw,54px)] leading-[1.22] tracking-[-0.015em] text-balance">
            When we finish, you own it, you understand how it works, and you can keep running it without us.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
