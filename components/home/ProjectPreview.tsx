import Link from "next/link";
import { Container } from "@/components/ui/Layout";
import { goals, kindLabels, projects } from "@/data/projects";
import { ShowcaseRing, type RingProject } from "./ShowcaseRing";

const sentenceCase = (text: string) => text.charAt(0) + text.slice(1).toLowerCase();

/** Only what the ring shows, so the full case studies stay out of the client bundle. */
const items: RingProject[] = projects.map((project) => ({
  slug: project.slug,
  name: project.name,
  image: project.image,
  video: project.video,
  tagline: project.tagline,
  description: project.description,
  madeFor: sentenceCase(project.category),
  goal: goals.find((goal) => goal.key === project.goal)?.label ?? "",
  kind: kindLabels[project.kind],
  includes: project.tags,
}));

export function ProjectPreview() {
  return (
    <section id="work" className="bg-paper py-[clamp(56px,7.5vw,104px)] text-ink">
      <Container>
        <div className="mb-[clamp(28px,4vw,56px)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-ink-faint">( SHOWCASE )</p>
            <h2 data-fade className="m-0 max-w-[15ch] font-serif text-[clamp(38px,6vw,84px)] leading-none tracking-[-0.03em]">
              Designed and built, end to end.
            </h2>
          </div>
          <div data-fade className="flex flex-col items-start gap-3 lg:items-end">
            <p className="m-0 max-w-[36ch] text-[15px] leading-[1.6] text-ink-muted lg:text-right">
              Projects from the studio, each marked as a concept or client work. Turn the ring to see what each one does.
            </p>
            <Link
              href="/work"
              data-cursor="View"
              data-analytics-event="Work Gallery Opened"
              data-analytics-location="home showcase"
              className="tap border-b-[1.5px] border-ink/40 pb-1 text-[15px] font-semibold text-ink"
            >
              View all {projects.length} projects →
            </Link>
          </div>
        </div>
        <ShowcaseRing projects={items} />
      </Container>
    </section>
  );
}
