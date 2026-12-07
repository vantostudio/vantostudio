"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProjectMotion } from "@/components/work/ProjectMotion";

export type FeaturedProject = {
  slug: string;
  name: string;
  image: string;
  video?: string;
  kind: string;
  caption: string;
};

export function LivingGrid({ projects }: { projects: FeaturedProject[] }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const active = hovered ?? focused;

  return (
    <ul role="list" className="living-grid m-0 grid list-none gap-4 p-0 sm:grid-cols-2 min-[56.25rem]:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] min-[56.25rem]:grid-rows-2">
      {projects.map((project, index) => {
        const lead = index === 0;
        return (
          <li key={project.slug} className={lead ? "min-w-0 sm:col-span-2 min-[56.25rem]:col-span-1 min-[56.25rem]:row-span-2" : "min-w-0"}>
            <Link
              href={`/work/${project.slug}`}
              data-analytics-event="Work Clicked"
              data-analytics-location="home showcase"
              data-analytics-project={project.name}
              data-analytics-destination="case study"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" || event.pointerType === "pen") setHovered(project.slug);
              }}
              onPointerLeave={() => setHovered(null)}
              onPointerCancel={() => setHovered(null)}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setFocused(project.slug);
              }}
              onBlur={() => setFocused(null)}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-paper-line bg-paper-card text-ink transition-colors hover:border-accent focus-visible:border-accent"
            >
              <div className={`living-grid-media relative isolate overflow-hidden bg-paper-deep ${lead ? "aspect-[8/5] sm:aspect-[2/1] min-[56.25rem]:aspect-auto min-[56.25rem]:min-h-[clamp(290px,31vw,406px)] min-[56.25rem]:flex-1" : "aspect-video min-[56.25rem]:aspect-auto min-[56.25rem]:min-h-32 min-[56.25rem]:flex-1"}`}>
                <Image
                  src={project.image}
                  alt=""
                  fill
                  loading={lead ? "eager" : undefined}
                  sizes={lead ? "(min-width: 1240px) 730px, (min-width: 900px) 60vw, 90vw" : "(min-width: 1240px) 380px, (min-width: 900px) 32vw, (min-width: 640px) 45vw, 90vw"}
                  className="object-cover object-left-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                />
                {active === project.slug && project.video && (
                  <div className="pointer-events-none absolute inset-0">
                    <ProjectMotion video={project.video} anchor="object-left-top" />
                  </div>
                )}
              </div>
              <div className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3.5 sm:px-4 ${lead ? "min-[56.25rem]:p-5" : ""}`}>
                <div>
                  <p className="m-0 text-xs font-medium text-ink-muted">{project.kind}</p>
                  <h3 className={`mt-0.5 mb-0 leading-snug font-semibold tracking-[-0.02em] ${lead ? "text-lg sm:text-xl" : "text-base"}`}>{project.name}</h3>
                  <p className="m-0 mt-0.5 text-sm leading-snug text-ink-muted">{project.caption}</p>
                </div>
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-paper-line text-accent transition-colors group-hover:border-accent group-focus-visible:border-accent">→</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
