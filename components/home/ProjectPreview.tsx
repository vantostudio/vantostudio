import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { featuredProjects, kindLabels, projects } from "@/data/projects";
import { LivingGrid, type FeaturedProject } from "./LivingGrid";

const items: FeaturedProject[] = featuredProjects.map(({ project, caption }) => ({
  slug: project.slug,
  name: project.name,
  image: project.image,
  video: project.video,
  kind: kindLabels[project.kind],
  caption,
}));

export function ProjectPreview() {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="scroll-mt-24 bg-paper pb-[clamp(48px,6vw,76px)]">
      <Container>
        <div className="mb-3.5 flex items-center justify-between gap-4 border-t border-paper-line pt-3.5">
          <h2 id="selected-work-title" className="m-0 text-sm font-semibold text-ink-muted">Selected work</h2>
          <ButtonLink
            href="/work"
            variant="text"
            data-analytics-event="Work Gallery Opened"
            data-analytics-location="home showcase"
            className="min-h-11 text-sm"
          >
            View all {projects.length} projects <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>
        <LivingGrid projects={items} />
      </Container>
    </section>
  );
}
