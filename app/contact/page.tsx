import type { Metadata } from "next";
import { StudioClock } from "@/components/layout/StudioClock";
import { ProjectForm } from "@/components/contact/ProjectForm";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Layout";
import { getNeed } from "@/data/contact";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Tell Vanto what you need in three quick questions and get a written quote on WhatsApp or email.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ need?: string | string[]; like?: string | string[] }>;
}) {
  const params = await searchParams;
  const needKey = Array.isArray(params.need) ? params.need[0] : params.need;
  // Arriving from a case study's "something like this". Resolved against the
  // real projects so nothing arbitrary from the URL reaches the brief.
  const likeSlug = Array.isArray(params.like) ? params.like[0] : params.like;
  const reference = likeSlug ? getProject(likeSlug)?.name : undefined;

  return (
    <PageShell footer={false}>
      <section className="relative isolate min-h-svh overflow-hidden pt-[clamp(128px,18vh,180px)] pb-[clamp(56px,7.5vw,104px)]">
        <div
          data-hero-fade
          className="pointer-events-none absolute top-[5%] right-[-16vw] -z-10 aspect-square w-[clamp(340px,52vw,760px)] rounded-full border border-paper/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[-20%] right-[-12%] -z-20 aspect-square w-[clamp(420px,62vw,900px)] rounded-full bg-[radial-gradient(circle,rgba(44,106,84,.12),transparent_68%)] blur-3xl"
          aria-hidden="true"
        />
        <Container className="grid items-start gap-[clamp(48px,7vw,100px)] lg:grid-cols-[.62fr_1.38fr]">
          <div data-hero-fade className="lg:sticky lg:top-[140px]">
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-paper/60">( START A PROJECT )</p>
            <h1 className="m-0 max-w-[11ch] font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-[-0.035em]">
              Tell us what you need.
            </h1>
            <p className="mt-7 max-w-[39ch] text-[clamp(15px,1.35vw,18px)] leading-[1.7] text-paper/68">
              Three quick questions, then we reply with a question or a written quote. No polished brief needed.
            </p>
            <dl className="mt-9 grid gap-4 border-t border-paper/14 pt-5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-paper/42">RESPONSE</dt>
                <dd className="mt-1.5 text-paper/78">Usually within two business days<StudioClock prefix=". It is " suffix=" in Nairobi" /></dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-paper/42">QUOTES</dt>
                <dd className="mt-1.5 text-paper/78">In writing, with scope and price fixed before work starts</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-paper/42">HOURS</dt>
                <dd className="mt-1.5 text-paper/78">{site.hours}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-paper/42">LANGUAGES</dt>
                <dd className="mt-1.5 text-paper/78">{site.languages}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-paper/42">NEXT STEP</dt>
                <dd className="mt-1.5 text-paper/78">Brief → conversation → written quote</dd>
              </div>
            </dl>
          </div>
          <div
            data-hero-fade
            className="flex flex-col justify-center rounded-[28px] border border-paper/12 bg-ink-soft/72 p-[clamp(24px,4.2vw,56px)] shadow-[0_32px_90px_-30px_rgba(23,50,43,.3)] backdrop-blur-sm lg:min-h-[620px]"
          >
            <ProjectForm initialNeed={getNeed(needKey)} reference={reference} />
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
