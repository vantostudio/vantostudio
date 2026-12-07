import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Layout";
import { ShowcaseGrid, type GridProject } from "@/components/work/ShowcaseGrid";
import { goals, kindLabels, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our work",
  description: "Explore Vanto’s business websites, online stores and booking experiences, including client work and independent studio concepts.",
  alternates: { canonical: "/work" },
};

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

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ goal?: string | string[] }> }) {
  const { goal } = await searchParams;
  const initialFilter = goals.find(({ key }) => key === goal)?.key ?? "all";

  return (
    <PageShell footerProps={{ eyebrow: "YOUR TURN", headline: "Have a website in mind?" }}>
      <section aria-labelledby="work-title" className="bg-paper pt-[clamp(112px,14vw,148px)] pb-[clamp(48px,6vw,76px)]">
        <Container>
          <h1 id="work-title" className="m-0 font-sans text-[clamp(2rem,5vw,3.5rem)] leading-tight font-semibold tracking-[-0.045em]">Our work</h1>
          <p className="mt-3 mb-7 max-w-[55ch] text-base leading-relaxed text-ink-muted">
            Explore client projects and studio concepts by what you want your website to do.
          </p>
          <ShowcaseGrid key={initialFilter} projects={items} filters={goals} initialFilter={initialFilter} />
        </Container>
      </section>
    </PageShell>
  );
}
