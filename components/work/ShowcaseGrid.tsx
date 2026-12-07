"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { ProjectMotion } from "./ProjectMotion";

export type GridProject = {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  video?: string;
  tagline: string;
  goal: string;
  goalLabel: string;
  /** Concept, studio product or client project. */
  kind: string;
};

/** Matches the `stage:` variant declared in globals.css. */
const STAGE_QUERY = "(min-width: 1024px) and (hover: hover)";

const subscribeToStage = (onChange: () => void) => {
  const query = matchMedia(STAGE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * `null` on the server and during hydration, so no preview video is requested
 * until the layout is known. With a pointer only the tile under it plays; on
 * touch each tile plays as it comes into view.
 */
function useStage() {
  return useSyncExternalStore<boolean | null>(
    subscribeToStage,
    () => matchMedia(STAGE_QUERY).matches,
    () => null,
  );
}

/**
 * Rows of two and three, alternating, never ending on a lone tile. Seven
 * projects fall as 2 · 3 · 2.
 */
function intoRows<T>(items: T[]) {
  const rows: T[][] = [];
  let at = 0;
  let size = 2;
  while (at < items.length) {
    const left = items.length - at;
    const take = left <= 3 ? left : left === 4 ? 2 : size;
    rows.push(items.slice(at, at + take));
    at += take;
    size = size === 2 ? 3 : 2;
  }
  return rows;
}

/** A wide and a narrow tile in rows of two, swapping sides row by row. */
const share = (rowSize: number, rowIndex: number, column: number) =>
  rowSize !== 2 ? 1 : (column === 0) === (rowIndex % 4 === 0) ? 1.4 : 1;

/**
 * A stable mosaic with motion on the active tile and when results are filtered.
 */
export function ShowcaseGrid({
  projects,
  filters,
  initialFilter,
}: {
  projects: GridProject[];
  filters: { key: string; label: string }[];
  initialFilter: string;
}) {
  const stage = useStage();
  const [filter, setFilter] = useState(initialFilter);
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = filter === "all" ? projects : projects.filter((project) => project.goal === filter);
  const rows = intoRows(shown);

  useEffect(() => {
    const restoreFilter = () => {
      const goal = new URLSearchParams(window.location.search).get("goal");
      setFilter(filters.find(({ key }) => key === goal)?.key ?? "all");
    };
    window.addEventListener("popstate", restoreFilter);
    return () => window.removeEventListener("popstate", restoreFilter);
  }, [filters]);

  const choose = (next: string) => {
    const url = new URL(window.location.href);
    if ((url.searchParams.get("goal") ?? "all") === next) return;
    if (next === "all") url.searchParams.delete("goal");
    else url.searchParams.set("goal", next);
    window.history.pushState(null, "", url);

    if ("startViewTransition" in document && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      document.startViewTransition(() => flushSync(() => setFilter(next)));
    } else {
      setFilter(next);
    }
  };

  return (
    <div>
      <div className="mb-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center border-t border-paper/14 pt-4" role="group" aria-label="Filter projects by goal">
        {[{ key: "all", label: "All" }, ...filters].map((option) => {
          const selected = option.key === filter;
          const total = option.key === "all" ? projects.length : projects.filter((project) => project.goal === option.key).length;
          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={selected}
              onClick={() => choose(option.key)}
              className={`inline-flex min-h-11 cursor-pointer items-center justify-between gap-2 sm:justify-center rounded-full border px-3.5 transition-colors duration-300 ${
                selected ? "border-accent-fill bg-accent-fill text-ink" : "border-paper/25 bg-transparent text-paper hover:border-accent"
              }`}
            >
              <span className="text-[15px] font-semibold">{option.label}</span>
              <span className="font-mono text-[11px] tracking-[0.08em] opacity-65 tabular-nums">{String(total).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status">{shown.length} projects shown</p>
      <div className="grid gap-x-[clamp(20px,2.4vw,32px)] gap-y-[clamp(40px,6vw,72px)] md:grid-cols-2 lg:flex lg:flex-col lg:gap-y-[clamp(56px,6vw,96px)]">
        {rows.map((row, rowIndex) => (
          <div key={row.map((project) => project.slug).join()} className="contents lg:flex lg:items-start lg:gap-[clamp(20px,2.4vw,32px)]">
            {row.map((project, column) => {
              const playing = stage ? hovered === project.slug : stage === false;
              // The narrower tile of a pair, and the middle of a three, sit lower.
              const dropped = row.length === 2 ? share(2, rowIndex, column) === 1 : column === 1;
              return (
                <div
                  key={project.slug}
                  onMouseEnter={() => setHovered(project.slug)}
                  onMouseLeave={() => setHovered((current) => (current === project.slug ? null : current))}
                  style={{ "--share": share(row.length, rowIndex, column), viewTransitionName: `project-${project.slug}` } as CSSProperties}
                  className={`group/tile min-w-0 lg:[flex:var(--share)_1_0%] ${
                    dropped ? "lg:mt-[clamp(28px,4.5vw,72px)]" : ""
                  }`}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    data-cursor="Open"
                    data-analytics-event="Work Clicked"
                    data-analytics-location="showcase grid"
                    data-analytics-project={project.name}
                    data-analytics-destination="case study"
                    onFocus={() => setHovered(project.slug)}
                    onBlur={() => setHovered((current) => (current === project.slug ? null : current))}
                    className="block rounded-xl"
                  >
                    <div
                      className={`relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-soft shadow-[0_28px_70px_-32px_rgba(23,50,43,.45)] ring-1 ring-paper-edge/70 lg:aspect-auto ${
                        row.length === 2 ? "lg:h-[clamp(250px,26vw,430px)]" : "lg:h-[clamp(190px,19vw,320px)]"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1024px) 50vw, 60vw"
                        className="object-cover object-left-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:stage:group-hover/tile:scale-[1.025]"
                      />
                      {playing && (
                        <div className="absolute inset-0">
                          <ProjectMotion video={project.video} anchor="object-left-top" />
                        </div>
                      )}
                    </div>
                    <div className="mt-5 flex items-baseline gap-4">
                      <h2 className="m-0 min-w-0 flex-1 font-sans text-[clamp(1.125rem,2.2vw,1.625rem)] leading-snug font-semibold tracking-[-0.025em]">{project.name}</h2>
                      <span
                        aria-hidden="true"
                        className="text-xl text-accent motion-safe:transition-transform motion-safe:duration-300 motion-safe:stage:group-hover/tile:translate-x-1"
                      >
                        →
                      </span>
                    </div>
                    <p className="mt-2.5 mb-0 line-clamp-2 text-[15px] leading-[1.6] text-paper/65">{project.tagline}</p>
                    <p className="mt-3 mb-0 font-mono text-[11px] tracking-[0.14em] text-paper/55 uppercase">{project.goalLabel} · {project.kind}</p>
                  </Link>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
