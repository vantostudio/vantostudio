import type { Metadata } from "next";
import { StudioClock } from "@/components/layout/StudioClock";
import { ProjectForm } from "@/components/contact/ProjectForm";
import { PageShell } from "@/components/layout/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { getNeed } from "@/data/contact";
import { getProject } from "@/data/projects";
import { site, mailto, whatsappLink } from "@/data/site";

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
      <section className="relative isolate min-h-svh overflow-hidden pt-[clamp(100px,13vw,148px)] pb-[clamp(56px,7.5vw,104px)]">
        <div
          data-hero-fade
          className="pointer-events-none absolute top-[5%] right-[-16vw] -z-10 aspect-square w-[clamp(340px,52vw,760px)] rounded-full border border-paper/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[-20%] right-[-12%] -z-20 aspect-square w-[clamp(420px,62vw,900px)] rounded-full bg-[radial-gradient(circle,rgba(44,106,84,.12),transparent_68%)] blur-3xl"
          aria-hidden="true"
        />
        <Container className="grid items-start gap-[clamp(24px,5vw,72px)] lg:grid-cols-[.62fr_1.38fr]">
          <div data-hero-fade className="contact-note surface-deep rounded-2xl bg-ink p-[clamp(22px,3vw,42px)] text-paper lg:sticky lg:top-[110px]">
            <h1 className="m-0 max-w-[15ch] font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-[-0.035em]">
              What should your website do next?
            </h1>
            <p className="mt-7 max-w-[39ch] text-[clamp(15px,1.35vw,18px)] leading-[1.7] text-paper/68">
              Tell us what you’re building. We’ll reply within two business days to talk scope, timing and price.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink href="#project-brief" size="sm">Start a project ↓</ButtonLink>
              <ButtonLink href={whatsappLink("Hello Vanto, I’d like to discuss a project.")} variant="outline" size="sm"
                data-analytics-event="WhatsApp Handoff" data-analytics-location="contact page">
                WhatsApp ↗
              </ButtonLink>
              <ButtonLink href={mailto} variant="text" data-analytics-event="Email Handoff" data-analytics-location="contact page">
                Email the studio
              </ButtonLink>
            </div>
            <p className="mt-5 text-sm text-paper/75">{site.location}<StudioClock prefix=" · " suffix=" local time" /></p>
          </div>
          <div
            id="project-brief"
            data-hero-fade
            className="flex scroll-mt-24 flex-col justify-center rounded-[28px] border border-paper/12 bg-ink-soft/72 p-[clamp(24px,4.2vw,56px)] shadow-[0_32px_90px_-30px_rgba(23,50,43,.3)] backdrop-blur-sm lg:min-h-[620px]"
          >
            <ProjectForm initialNeed={getNeed(needKey)} reference={reference} />
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
