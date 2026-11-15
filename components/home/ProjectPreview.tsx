import Link from "next/link";
import { Container } from "@/components/ui/Layout";
import { WorkIndex } from "@/components/work/WorkIndex";
import { featuredProjects, projects } from "@/data/projects";

export function ProjectPreview() {
  return (
    <section id="work" className="bg-paper py-[clamp(72px,10vw,150px)] text-ink">
      <Container>
        <div className="mb-[clamp(40px,6vw,72px)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.14em] text-ink-faint">( SELECTED WORK )</p>
            <h2 data-fade className="m-0 max-w-[14ch] font-serif text-[clamp(38px,6vw,84px)] leading-none tracking-[-0.03em]">
              Different businesses. Clear digital stories.
            </h2>
          </div>
          <div data-fade className="flex flex-col items-start gap-3 md:items-end">
            <p className="m-0 max-w-[34ch] text-[15px] leading-[1.6] text-ink-muted md:text-right">
              Studio concepts, each built end to end.
            </p>
            <Link
              href="/work"
              data-cursor="View"
              data-analytics-event="Work Gallery Opened"
              data-analytics-location="home selected work"
              className="border-b-[1.5px] border-ink/40 pb-1 text-[15px] font-semibold text-ink"
            >
              View all {projects.length} projects →
            </Link>
          </div>
        </div>
        <WorkIndex projects={featuredProjects} light location="home selected work" />
      </Container>
    </section>
  );
}
