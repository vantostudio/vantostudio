import Link from "next/link";
import { ProjectCover } from "@/components/work/ProjectCover";
import { featuredProjects, kindLabels } from "@/data/projects";

export function ProjectPreview() {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="mt-9 scroll-mt-24 sm:mt-12">
      <div className="mb-3 flex items-center justify-between border-t border-paper-edge">
        <h2 id="selected-work-title" className="font-semibold">Selected work</h2>
        <Link href="/work" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          data-analytics-event="Work Gallery Opened" data-analytics-location="home showcase">All work →</Link>
      </div>
      <div className="work-spread">
        {featuredProjects.map(({ project, caption }, index) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="group min-w-0"
            data-analytics-event="Work Clicked" data-analytics-location="home showcase" data-analytics-project={project.name}>
            <ProjectCover {...project} priority={index === 0} sizes={index === 0 ? "(min-width: 900px) 60vw, 90vw" : "(min-width: 900px) 30vw, 45vw"} />
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-2">
              <h3 className="font-serif text-[clamp(1.25rem,2.1vw,1.85rem)] leading-tight group-hover:underline decoration-1 underline-offset-4">{project.name}</h3>
              <span className="text-xs text-ink-muted">{kindLabels[project.kind]}</span>
            </div>
            <p className="mt-1 text-sm leading-snug text-ink-muted">{caption}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
