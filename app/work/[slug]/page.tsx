import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { WhatsAppMark } from "@/components/ui/BrandMarks";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { CaseStudyImage } from "@/components/work/CaseStudyImage";
import { ProjectMotion } from "@/components/work/ProjectMotion";
import { getProject, kindLabels, previewOf, projects } from "@/data/projects";
import { whatsappLink } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.name, description: project.intro } : { title: "Project not found" };
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.findIndex(({ slug }) => slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const decisions = project.blocks.filter((block) => block.summary);
  const live = project.kind !== "concept";
  const preview = previewOf(project);

  return (
    <PageShell footer={false}>
      {/* The work is on screen before any paragraph: name, one line, then the
          preview, with the written detail underneath it. */}
      <section className="bg-[radial-gradient(circle_at_82%_8%,rgba(44,106,84,.1),transparent_34%)] pt-[clamp(120px,18vh,172px)] pb-[clamp(28px,4vw,44px)]">
        <Container>
          <Link data-hero-fade data-cursor="Back" href="/work" className="tap mb-[clamp(24px,4vw,40px)] inline-flex font-mono text-xs tracking-[0.08em] text-paper/60">← SHOWCASE</Link>
          <p data-hero-fade className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.1em] text-paper/60">
            <span>{project.category}</span>
            <span className="rounded-md border border-accent/60 px-2.5 py-1 text-[11px] text-accent uppercase">{kindLabels[project.kind]}{live ? " · Live" : ""}</span>
          </p>
          <h1 className="m-0 max-w-[16ch] font-serif text-[clamp(44px,7.5vw,108px)] leading-[0.96] tracking-[-0.035em]">
            <span data-line><span data-line-inner>{project.name}</span></span>
          </h1>
          <div className="mt-[clamp(16px,2vw,24px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <p data-hero-fade className="m-0 max-w-[26ch] font-serif text-[clamp(22px,2.8vw,40px)] leading-[1.15] tracking-[-0.02em] text-paper/90 italic">{project.tagline}</p>
            <div data-hero-fade>
              <ButtonLink
                href={preview.href}
                target="_blank"
                size="lg"
                data-cursor="Visit"
                data-analytics-event="Work Clicked"
                data-analytics-location="case study hero"
                data-analytics-project={project.name}
                data-analytics-destination="live website"
              >
                {project.linkLabel} ↗
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section className="pb-[clamp(56px,8vw,104px)]">
        <Container>
          <div data-hero-fade>
            <BrowserFrame domain={preview.label}>
              <div className="aspect-[16/9] overflow-hidden">
                <ProjectMotion video={project.video} poster={project.image} alt={project.imageAlt} />
              </div>
            </BrowserFrame>
          </div>
          <dl data-fade className="mt-[clamp(28px,4vw,48px)] grid gap-x-[clamp(24px,4vw,56px)] gap-y-6 border-y border-paper/14 py-7 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto]">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.1em] text-paper/60">THE IDEA</dt>
              <dd className="mt-2 mb-0 max-w-[52ch] text-[clamp(15px,1.3vw,17px)] leading-[1.6]">{project.description}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.1em] text-paper/60">WHAT IT COVERS</dt>
              <dd className="mt-2 mb-0 text-[clamp(15px,1.3vw,17px)] leading-[1.6]">{project.tags.join(" · ")}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.1em] text-paper/60">SEE IT</dt>
              <dd className="mt-2 mb-0">
                <a
                  href={preview.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Visit"
                  data-analytics-event="Work Clicked"
                  data-analytics-location="case study details"
                  data-analytics-project={project.name}
                  data-analytics-destination="live website"
                  className="tap border-b-[1.5px] border-accent pb-1 text-[clamp(15px,1.3vw,17px)] font-semibold text-accent"
                >
                  {project.linkLabel} ↗
                </a>
              </dd>
            </div>
          </dl>
          {project.disclaimer && (
            <p data-fade className="mt-5 mb-0 max-w-[78ch] text-sm leading-[1.6] text-paper/60">{project.disclaimer}</p>
          )}
        </Container>
      </section>
      <section className="bg-paper py-[clamp(56px,7.5vw,104px)] text-ink">
        <Container className="flex flex-col gap-[clamp(64px,9vw,120px)]">
          {decisions.map((block) => (
            <article data-work key={block.label}>
              <div className="overflow-hidden rounded-[18px] border border-paper-line bg-paper-deep shadow-[0_24px_60px_-24px_rgba(23,50,43,.3)]">
                <div className="aspect-[16/9] overflow-hidden">
                  <CaseStudyImage
                    src={block.image}
                    alt={block.imageAlt}
                    sizes="(max-width: 1360px) calc(100vw - 40px), 1128px"
                    parallax
                  />
                </div>
              </div>
              <div className="mt-[clamp(22px,3vw,36px)] grid gap-x-[clamp(28px,5vw,72px)] gap-y-4 md:grid-cols-2">
                <div>
                  <p className="mb-3 font-mono text-xs tracking-[0.12em] text-ink-faint">{block.label}</p>
                  <h2 className="m-0 max-w-[18ch] font-serif text-[clamp(28px,3.4vw,46px)] leading-[1.04] tracking-[-0.025em]">{block.title}</h2>
                </div>
                <p className="m-0 max-w-[48ch] text-[clamp(16px,1.4vw,18px)] leading-[1.65] text-ink-body md:pt-8">{block.summary}</p>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <section className="py-[clamp(56px,7.5vw,104px)] text-center">
        <div className="mx-auto max-w-[940px] px-[clamp(20px,5vw,56px)]">
          <p data-fade className="mb-[clamp(24px,3vw,36px)] font-mono text-xs tracking-[0.14em] text-paper/60">
            ( {live ? "WHERE IT STANDS" : "WHAT IT SHOWS"} )
          </p>
          <blockquote data-fade className="m-0 font-serif text-[clamp(26px,3.6vw,48px)] leading-[1.16] tracking-[-0.02em] text-balance">{project.result}</blockquote>
        </div>
      </section>
      <footer className="surface-deep bg-ink pt-[clamp(56px,7.5vw,104px)] text-paper">
        <Container>
          {/* The one ask. Both routes arrive with the project already named, so
              the first message is half written. */}
          <div className="flex flex-col items-start gap-[26px] border-b border-paper/12 pb-[clamp(56px,8vw,104px)]">
            <h2 data-fade className="m-0 max-w-[14ch] font-serif text-[clamp(40px,7vw,104px)] leading-[0.96] tracking-[-0.03em] text-balance">
              Want something like {project.name}?
            </h2>
            <div data-fade className="flex flex-wrap items-center gap-3">
              <ButtonLink
                href={`/contact?like=${project.slug}`}
                data-magnetic
                data-cursor="Start"
                data-analytics-event="Contact Clicked"
                data-analytics-location="case study footer"
                data-analytics-label="Something like this"
                data-analytics-project={project.name}
                size="lg"
                className="px-[34px] py-[17px] transition-transform duration-300"
              >
                Start a brief
              </ButtonLink>
              <ButtonLink
                href={whatsappLink(`Hello Vanto, I’d like something like ${project.name}.`)}
                target="_blank"
                data-cursor="Chat"
                data-analytics-event="WhatsApp Handoff"
                data-analytics-location="case study footer"
                data-analytics-label="Something like this"
                data-analytics-project={project.name}
                variant="outline"
                size="lg"
                className="py-[17px]"
              >
                <WhatsAppMark />
                Ask on WhatsApp ↗
              </ButtonLink>
            </div>
          </div>
          <Link
            data-work
            data-cursor="Next"
            data-analytics-event="Work Clicked"
            data-analytics-location="next case study"
            data-analytics-project={next.name}
            data-analytics-destination="case study"
            href={`/work/${next.slug}`}
            className="flex flex-wrap items-end justify-between gap-6 py-[clamp(40px,6vw,72px)]"
          >
            <span className="flex flex-col gap-3.5"><small className="font-mono text-xs tracking-[0.14em] text-paper/50">( NEXT PROJECT )</small><strong className="font-serif text-[clamp(36px,6vw,88px)] font-normal leading-[0.96] tracking-[-0.03em]">{next.name}</strong></span>
            <span className="text-[15px] font-semibold text-paper">See it →</span>
          </Link>
          <div className="flex flex-wrap justify-between gap-4 border-t border-paper/12 py-6 font-mono text-xs text-paper/55"><span>© 2026 VANTO</span><span>NGONG TOWN / KENYA</span></div>
        </Container>
      </footer>
    </PageShell>
  );
}
