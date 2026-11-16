import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { ShowcaseGrid, type GridProject } from "@/components/work/ShowcaseGrid";
import { goals, kindLabels, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Showcase",
  description: "Websites, stores and concepts designed and built end to end by Vanto. Find one you like and have something like it shaped around your business.",
};

/** Only what the grid shows, so the full case studies stay out of the client bundle. */
const items: GridProject[] = projects.map((project) => ({
  slug: project.slug,
  name: project.name,
  image: project.image,
  imageAlt: project.imageAlt,
  video: project.video,
  tagline: project.tagline,
  goal: project.goal,
  goalLabel: goals.find((goal) => goal.key === project.goal)?.label ?? "",
  kind: kindLabels[project.kind],
}));

export default function WorkPage() {
  return (
    <PageShell footerProps={{ eyebrow: "YOUR TURN", headline: "Want something like these?" }}>
      <PageHero
        eyebrow="SHOWCASE"
        note={`${String(projects.length).padStart(2, "0")} PROJECTS`}
        lines={[<>Work we have</>, <>designed and <em className="text-accent">built.</em></>]}
        intro="Projects the studio has designed and built end to end, each marked as a concept or client work. Find one you like and we shape something like it around your business."
      />
      <div className="pt-[clamp(8px,2vw,24px)] pb-[clamp(56px,7.5vw,104px)]">
        <Container>
          <ShowcaseGrid projects={items} filters={goals} />
        </Container>
      </div>
    </PageShell>
  );
}
