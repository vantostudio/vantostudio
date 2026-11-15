"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { goals, type Project } from "@/data/projects";
import { ProjectMotion } from "./ProjectMotion";

/** Matches the `stage:` variant declared in globals.css. */
const STAGE_QUERY = "(min-width: 1024px) and (hover: hover)";

const subscribeToStage = (onChange: () => void) => {
  const query = matchMedia(STAGE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * `null` on the server and during hydration, so no preview video is requested
 * until the layout is known. Otherwise both layouts would fetch their videos
 * and a desktop visitor would download seven previews it never shows.
 */
function useStage() {
  return useSyncExternalStore<boolean | null>(
    subscribeToStage,
    () => matchMedia(STAGE_QUERY).matches,
    () => null,
  );
}

/**
 * The work as one list beside one preview. Pointing at a row plays that
 * project on the stage; the row itself opens the case study. Without hover or
 * the width for it, the stage goes and each row carries its own preview.
 */
export function WorkIndex({
  projects,
  grouped = false,
  light = false,
  location,
}: {
  projects: Project[];
  /** Group rows under what the client came for, rather than one flat list. */
  grouped?: boolean;
  /** Set on the lighter reading surface so the frames pick the matching edge. */
  light?: boolean;
  /** Reported with the click so analytics can tell the two indexes apart. */
  location: string;
}) {
  const stage = useStage();
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const active = projects.find((project) => project.slug === activeSlug) ?? projects[0];
  const groups = grouped
    ? goals
        .map((goal) => ({ ...goal, projects: projects.filter((project) => project.goal === goal.key) }))
        .filter((group) => group.projects.length)
    : [{ key: "all", label: "", projects }];

  return (
    <div className="grid items-start gap-x-[clamp(32px,5vw,72px)] stage:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div className="sticky top-[112px] hidden stage:block" aria-hidden="true">
        <div data-fade>
          <BrowserFrame domain={active.domain} light={light}>
            <div className="relative aspect-[16/9] overflow-hidden bg-paper-deep">
              {/* Every poster stays mounted so a change of project is a fade,
                  not a blank frame while the next one loads. */}
              {projects.map((project) => (
                <Image
                  key={project.slug}
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 1360px) 50vw, 640px"
                  className={`object-cover object-top transition-opacity duration-500 ${
                    project.slug === active.slug ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0">
                <ProjectMotion key={active.slug} video={stage ? active.video : undefined} />
              </div>
            </div>
          </BrowserFrame>
        </div>
      </div>

      <div className="flex flex-col gap-[clamp(40px,5vw,60px)]">
        {groups.map((group) => (
          <section key={group.key} aria-label={group.label || undefined} className={group.label ? "" : "border-t border-paper/14"}>
            {group.label && (
              <p data-fade className="m-0 border-b border-paper/14 pb-3.5 font-mono text-[11px] tracking-[0.14em] text-paper/60 uppercase">
                {group.label}
              </p>
            )}
            {group.projects.map((project) => {
              const current = project.slug === active.slug;
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  data-work
                  data-cursor="Open"
                  data-analytics-event="Work Clicked"
                  data-analytics-location={location}
                  data-analytics-project={project.name}
                  data-analytics-destination="case study"
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                  className="group block border-b border-paper/14 py-[clamp(24px,3vw,32px)] md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:gap-x-10 stage:block"
                >
                  <div className="mb-6 md:mb-0 stage:hidden">
                    <BrowserFrame domain={project.domain} light={light}>
                      <div className="aspect-[16/9] overflow-hidden">
                        <ProjectMotion
                          video={stage === false ? project.video : undefined}
                          poster={project.image}
                          alt={project.imageAlt}
                          sizes="(max-width: 1024px) calc(100vw - 40px), 920px"
                        />
                      </div>
                    </BrowserFrame>
                  </div>
                  <div>
                  <div className="flex items-baseline justify-between gap-5">
                    <h3
                      className={`m-0 font-serif text-[clamp(34px,4.2vw,58px)] leading-none tracking-[-0.025em] transition-opacity duration-300 ${
                        current ? "" : "stage:opacity-60"
                      }`}
                    >
                      {project.name}
                    </h3>
                    <span className="flex shrink-0 items-center gap-4">
                      {project.kind === "product" && (
                        <span className="rounded-md border border-accent/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-accent">LIVE</span>
                      )}
                      <span
                        aria-hidden="true"
                        className={`text-xl transition-[opacity,transform] duration-300 group-hover:translate-x-1 ${
                          current ? "opacity-100" : "stage:opacity-0"
                        }`}
                      >
                        →
                      </span>
                    </span>
                  </div>
                  <p className="mt-3.5 mb-0 max-w-[46ch] text-[15px] leading-[1.6] text-paper/65">{project.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}
