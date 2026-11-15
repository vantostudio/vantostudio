import { HomeHero } from "@/components/home/HomeHero";
import { ProjectPreview } from "@/components/home/ProjectPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { HomeProcess } from "@/components/home/HomeProcess";
import { Testimonials } from "@/components/home/Testimonials";
import { HomeFaq } from "@/components/home/HomeFaq";
import { PageShell } from "@/components/layout/PageShell";

export default function HomePage() {
  return (
    <PageShell footerProps={{ headline: "Have something important to build?" }}>
      <HomeHero />
      <ProjectPreview />
      <ServicesPreview />
      <HomeProcess />
      <Testimonials />
      <HomeFaq />
    </PageShell>
  );
}
