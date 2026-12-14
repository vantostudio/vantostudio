import type { Metadata } from "next";
import { ProjectForm } from "@/components/contact/ProjectForm";
import { PageShell } from "@/components/layout/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { getNeed } from "@/data/contact";
import { getProject } from "@/data/projects";
import { mailto, whatsappLink } from "@/data/site";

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
        <Container>
          <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-tight">{needKey === "care" ? "Care for your Vanto site" : "Tell us about your project"}</h1>
          <p className="mt-2 mb-7 max-w-[55ch] text-ink-muted">Send a short brief. We’ll reply within two business days to discuss scope, timing and a quote.</p>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]">
            <div id="project-brief" className="min-w-0 scroll-mt-28 border-t border-paper-edge py-6">
              <ProjectForm initialNeed={getNeed(needKey)} reference={reference} />
            </div>
            <aside className="border-t border-paper-edge py-6">
              <h2 className="font-serif text-2xl">Prefer a conversation?</h2>
              <div className="mt-3 flex flex-wrap gap-3">
                <ButtonLink href={whatsappLink("Hello Vanto, I’d like to discuss a project.")} variant="outline" size="sm" data-analytics-event="WhatsApp Handoff" data-analytics-location="contact page">WhatsApp ↗</ButtonLink>
                <ButtonLink href={mailto} variant="text">Email the studio</ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
