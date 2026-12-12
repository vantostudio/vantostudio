"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type FeaturedProject = {
  slug: string;
  name: string;
  image: string;
  video?: string;
  kind: string;
  caption: string;
};

export function LivingGrid({ projects }: { projects: FeaturedProject[] }) {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const project = projects[selected];
  const href = `/work/${project.slug}`;

  return (
    <div className="project-exhibit" data-project={project.slug}>
      <div className="exhibit-stage">
        <div className="exhibit-contours" aria-hidden="true" />
        {playing && project.video ? (
          <video
            key={project.slug}
            className="exhibit-screen"
            aria-label={`${project.name} walkthrough`}
            poster={project.image}
            autoPlay
            muted
            playsInline
            controls
          >
            <source src={project.video.replace(/\.webm$/, ".mp4")} type="video/mp4" />
            <source src={project.video} type="video/webm" />
          </video>
        ) : (
          <Link
            key={project.slug}
            href={href}
            className="exhibit-screen"
            aria-label={`Open ${project.name} case study`}
            data-analytics-event="Work Clicked"
            data-analytics-location="home showcase"
            data-analytics-project={project.name}
          >
            <Image src={project.image} alt="" fill sizes="(min-width: 1240px) 630px, (min-width: 768px) 55vw, 82vw" loading="eager" className="object-cover object-top" />
          </Link>
        )}
      </div>
      <div className="exhibit-info">
        <div aria-live="polite" aria-atomic="true">
          <span className="text-xs font-medium text-accent">{project.kind}</span>
          <h3 className="mt-1 font-serif text-[clamp(1.9rem,4vw,3rem)] leading-tight">{project.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.caption}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-paper-line pb-2">
          <Link href={href} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
            data-analytics-event="Work Clicked" data-analytics-location="home showcase" data-analytics-project={project.name}>
            Open case study <span className="ml-2" aria-hidden="true">→</span>
          </Link>
          {project.video && (
            <button type="button" className="exhibit-play" onClick={() => setPlaying(!playing)}>
              {playing ? "Close preview" : "Play preview"}
            </button>
          )}
        </div>
        <div className="exhibit-index" role="group" aria-label="Choose a featured project">
          {projects.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={selected === index}
              onClick={() => {
                setSelected(index);
                setPlaying(false);
              }}
            >
              <span className="relative block aspect-video overflow-hidden rounded-md">
                <Image src={item.image} alt="" fill sizes="(min-width: 768px) 120px, 26vw" className="object-cover object-top" />
              </span>
              <span className="mt-1.5 block">{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
