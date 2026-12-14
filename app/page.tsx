import { HomeHero } from "@/components/home/HomeHero";
import { ProjectPreview } from "@/components/home/ProjectPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { HomeProcess } from "@/components/home/HomeProcess";
import { Testimonials } from "@/components/home/Testimonials";
import { HomeFaq } from "@/components/home/HomeFaq";
import { PageShell } from "@/components/layout/PageShell";

import { Container } from "@/components/ui/Layout";

export default function HomePage() {
  return (
    <PageShell footerProps={{ headline: "Have a project in mind?" }}>
      <Container className="pt-[clamp(112px,11vw,140px)] pb-[clamp(48px,6vw,76px)]">
        <HomeHero />
        <ProjectPreview />
      </Container>
      <ServicesPreview />
      <HomeProcess />
      <Testimonials />
      <HomeFaq />
    </PageShell>
  );
}
