import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { WorkIndex } from "@/components/work/WorkIndex";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected websites and digital products shaped by Vanto from strategy and design through development.",
};

export default function WorkPage() {
  return (
    <PageShell footerProps={{ eyebrow: "YOUR TURN", headline: "Ready to make the next project real?" }}>
      <PageHero
        eyebrow="THE WORK"
        note={`${String(projects.length).padStart(2, "0")} SELECTED PROJECTS`}
        lines={[<>Selected websites.</>, <>Built with <em className="text-accent">intent.</em></>]}
        intro="Studio concepts, each taken from strategy through to a working build. Client work joins here as it launches."
      />
      <div className="pt-[clamp(24px,4vw,56px)] pb-[clamp(80px,12vw,160px)]">
        <Container>
          <WorkIndex projects={projects} grouped location="work gallery" />
        </Container>
      </div>
    </PageShell>
  );
}
