"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectMotion } from "@/components/work/ProjectMotion";

export type RingProject = {
  slug: string;
  name: string;
  image: string;
  video?: string;
  tagline: string;
  description: string;
  madeFor: string;
  goal: string;
  /** Concept, studio product or client project. */
  kind: string;
  includes: string[];
};

/** Keep in step with the `ring-pin` variant in globals.css. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
/** Page scroll spent on each project while the ring is pinned, in viewport heights. */
const SCROLL_PER_CARD = 0.42;
/** Cards passing the front each second while the ring turns on its own. */
const DRIFT = 0.14;
/** Ring radius and how far its far side is raised, as shares of a card's width. */
const RADIUS = 1.3;
const LIFT = 0.78;
/** Marks on the dial under the cards, per card. The first of each sits under its card. */
const TICKS_PER_CARD = 10;
/** How tightly the ring is gathered behind the front card before it opens. */
const FOLDED = 0.3;

/** Shortest signed distance round a loop of `count`, in [-count/2, count/2). */
const wrap = (value: number, count: number) => ((((value + count / 2) % count) + count) % count) - count / 2;
const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value));

/**
 * Where a card sits `offset` places round from the front, with the ring opened
 * to `spread` of its full size. Sized from `--cw` alone, so the server renders
 * the resting ring and CSS keeps it responsive.
 */
function place(offset: number, count: number, spread = 1): CSSProperties {
  const angle = offset * (360 / count);
  const cos = Math.cos((angle * Math.PI) / 180);
  const depth = (1 - cos) / 2;
  // Past side-on a card turns its face inwards, so it is never seen mirrored.
  const turn = cos < 0 ? 180 : 0;
  // While the ring is still gathered, everything but the front card is faint.
  const gathered = 1 - (1 - spread) * Math.min(1, depth * 6);
  return {
    transform: `translate(-50%, -50%) translateY(calc(var(--cw) * ${(-LIFT * spread * depth).toFixed(4)})) rotateY(${angle.toFixed(3)}deg) translateZ(calc(var(--cw) * ${(RADIUS * spread).toFixed(4)})) rotateY(${turn}deg)`,
    opacity: Number(((1 - 0.68 * depth) * gathered).toFixed(3)),
  };
}

/** The ring's plane rises towards the back; the dial is sheared to lie in it. */
const SLOPE = LIFT / (2 * RADIUS);
const dialTransform = (turns: number, count: number, spread = 1) =>
  `translateY(calc(var(--cw) * ${(0.37 - (LIFT / 2) * spread).toFixed(4)})) matrix3d(1,0,0,0,0,1,0,0,0,${SLOPE},1,0,0,0,0,1) rotateY(${(-turns * (360 / count)).toFixed(3)}deg) scale3d(${spread.toFixed(4)},${spread.toFixed(4)},${spread.toFixed(4)})`;

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * The projects as a ring that turns around the one in front. With room and
 * motion allowed the ring pins and the page's own scroll turns it; otherwise
 * it drifts until touched and is turned by swiping, the arrows or a card.
 */
export function ShowcaseRing({ projects }: { projects: RingProject[] }) {
  const count = projects.length;
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const motion = useRef({
    progress: 0,
    target: 0,
    front: 0,
    scrolledAt: 0,
    // Opening: 1 is the full ring. Leaning: how the ring banks into a turn.
    spread: 1,
    openedAt: 0,
    lean: 0,
    // Where the pointer is asking the ring to tilt, and where it has got to.
    aimX: 0,
    aimY: 0,
    tiltX: 0,
    tiltY: 0,
    pinned: false,
    playing: true,
    hover: false,
    dragging: false,
    still: false,
  });
  const drag = useRef<{ id: number; x: number; start: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pinned, setPinned] = useState(false);
  const [moving, setMoving] = useState(-1);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const area = areaRef.current;
    const ring = ringRef.current;
    const dial = dialRef.current;
    const floor = floorRef.current;
    if (!root || !stage || !area || !ring || !dial || !floor) return;
    gsap.registerPlugin(ScrollTrigger);
    const state = motion.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    state.still = reduced;
    if (!reduced) state.spread = FOLDED;
    let frame = 0;
    let last = 0;
    let drawn = "";

    const render = (now: number) => {
      const elapsed = Math.min(0.05, (now - last) / 1000);
      last = now;
      const ease = 1 - Math.exp(-elapsed * 7);
      if (!state.pinned && state.playing && !state.hover && !state.dragging && !reduced) state.target += elapsed * DRIFT;
      // Once the page stops scrolling the ring settles square on the nearest card.
      const goal = state.pinned && now - state.scrolledAt > 160 ? Math.round(state.target) : state.target;
      const before = state.progress;
      state.progress = reduced ? goal : before + (goal - before) * ease;
      if (!reduced) {
        if (state.openedAt) state.spread = FOLDED + (1 - FOLDED) * (1 - (1 - Math.min(1, (now - state.openedAt) / 1500)) ** 3);
        // The ring banks into a turn in proportion to how fast it is turning.
        const speed = elapsed > 0 ? (state.progress - before) / elapsed : 0;
        state.lean += (clamp(speed * 2.2, 6) - state.lean) * ease;
        state.tiltX += (state.aimX - state.tiltX) * ease * 0.6;
        state.tiltY += (state.aimY - state.tiltY) * ease * 0.6;
      }
      // The ring winds in by a card and a half as it opens.
      const turns = state.progress - (1 - state.spread) * 2.1;
      const next = `${turns.toFixed(4)}|${state.spread.toFixed(4)}|${state.lean.toFixed(2)}|${state.tiltX.toFixed(2)}|${state.tiltY.toFixed(2)}`;
      if (next !== drawn) {
        drawn = next;
        cardRefs.current.forEach((card, index) => {
          if (card) Object.assign(card.style, place(wrap(index - turns, count), count, state.spread));
        });
        dial.style.transform = dialTransform(turns, count, state.spread);
        floor.style.opacity = (state.spread * (1 - Math.min(1, 2 * Math.abs(turns - Math.round(turns))) * 0.75)).toFixed(3);
        ring.style.transform = `translateZ(calc(var(--cw) * ${-RADIUS})) rotateX(${state.tiltX.toFixed(2)}deg) rotateY(${state.tiltY.toFixed(2)}deg) rotateZ(${state.lean.toFixed(2)}deg)`;
        const front = ((Math.round(state.progress) % count) + count) % count;
        if (front !== state.front) {
          state.front = front;
          setActive(front);
        }
      }
      frame = requestAnimationFrame(render);
    };

    // Only spend frames while the ring is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(render);
      }
    });
    observer.observe(root);

    // The ring opens out once, the first time enough of it is in view.
    const opener = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        state.openedAt = performance.now();
        opener.disconnect();
      },
      { threshold: 0.45 },
    );
    if (!reduced) opener.observe(area);

    // A sideways trackpad or wheel gesture turns the ring where it is not pinned.
    let settle: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (event: WheelEvent) => {
      if (state.pinned || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      state.target += event.deltaX / (area.clientWidth * 0.42);
      state.playing = false;
      setPlaying(false);
      clearTimeout(settle);
      settle = setTimeout(() => {
        state.target = Math.round(state.target);
      }, 180);
    };
    area.addEventListener("wheel", onWheel, { passive: false });

    const media = gsap.matchMedia();
    media.add(PIN_QUERY, () => {
      state.pinned = true;
      state.target = 0;
      setPinned(true);
      triggerRef.current = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: () => `+=${Math.round(innerHeight * SCROLL_PER_CARD * (count - 1))}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        // Created after the pinned process section further down the page, so
        // it has to be measured first for that one to land in the right place.
        refreshPriority: 1,
        onUpdate: (self) => {
          state.target = self.progress * (count - 1);
          state.scrolledAt = performance.now();
        },
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        triggerRef.current = null;
        state.pinned = false;
        state.target = Math.round(state.progress);
        setPinned(false);
      };
    });

    return () => {
      media.revert();
      observer.disconnect();
      opener.disconnect();
      area.removeEventListener("wheel", onWheel);
      clearTimeout(settle);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  // The front card plays its preview once the ring has come to rest on it.
  useEffect(() => {
    const resting = pinned || !playing;
    const timer = setTimeout(() => setMoving(resting ? active : -1), resting ? 500 : 0);
    return () => clearTimeout(timer);
  }, [active, pinned, playing]);

  const hold = () => {
    motion.current.playing = false;
    setPlaying(false);
  };

  const show = (index: number) => {
    const state = motion.current;
    const trigger = triggerRef.current;
    if (trigger) {
      // Pinned, the scroll position is the ring's position, so move that.
      scrollTo({ top: trigger.start + (index / (count - 1)) * (trigger.end - trigger.start), behavior: "smooth" });
      return;
    }
    state.target = state.progress + wrap(index - state.progress, count);
    hold();
  };

  const step = (by: number) => {
    const state = motion.current;
    if (triggerRef.current) {
      show(Math.min(count - 1, Math.max(0, state.front + by)));
      return;
    }
    state.target = Math.round(state.target) + by;
    hold();
  };

  const togglePlaying = () => {
    const next = !motion.current.playing;
    motion.current.playing = next;
    setPlaying(next);
  };

  const onCardClick = (index: number) => {
    if (suppressClick.current) return;
    if (index === motion.current.front) router.push(`/work/${projects[index].slug}`);
    else show(index);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  };

  // The ring tips a few degrees towards the pointer, so it reads as an object.
  const onMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const state = motion.current;
    if (state.still) return;
    const box = event.currentTarget.getBoundingClientRect();
    state.aimY = clamp(((event.clientX - box.left) / box.width - 0.5) * 9, 4.5);
    state.aimX = clamp(-((event.clientY - box.top) / box.height - 0.5) * 6, 3);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (motion.current.pinned || (event.pointerType === "mouse" && event.button !== 0)) return;
    drag.current = { id: event.pointerId, x: event.clientX, start: motion.current.target, moved: false };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const travelled = event.clientX - current.x;
    if (!current.moved) {
      if (Math.abs(travelled) < 6) return;
      current.moved = true;
      motion.current.dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      hold();
    }
    motion.current.target = current.start - travelled / (event.currentTarget.clientWidth * 0.42);
  };

  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    if (!current.moved) return;
    motion.current.dragging = false;
    motion.current.target = Math.round(motion.current.target);
    // The release also fires a click on whichever card is under the pointer.
    suppressClick.current = true;
    setTimeout(() => {
      suppressClick.current = false;
    }, 0);
  };

  const arrow =
    "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-paper-edge bg-transparent text-ink transition-colors hover:bg-paper-hover disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <div
      ref={rootRef}
      onKeyDown={onKeyDown}
      onMouseEnter={() => {
        motion.current.hover = true;
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => {
        motion.current.hover = false;
        motion.current.aimX = 0;
        motion.current.aimY = 0;
      }}
    >
      <div
        ref={stageRef}
        className="flex flex-col gap-4 [--cw:62vw] sm:[--cw:min(50vw,400px)] lg:[--cw:clamp(300px,calc((100svh-352px)/1.29),min(34vw,540px))] ring-pin:h-svh ring-pin:pt-[104px] ring-pin:pb-7"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-ink-faint">
            <span className="hidden ring-pin:inline">( SCROLL TO TURN THE RING )</span>
            <span className="ring-pin:hidden">( SWIPE<span className="max-sm:hidden"> OR DRAG TO TURN</span> )</span>
          </p>
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={togglePlaying} className="mr-1 inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent px-2 text-ink-faint transition-colors hover:text-accent motion-reduce:hidden ring-pin:hidden">
              <span className="font-mono text-[11px] tracking-[0.14em]">{playing ? "PAUSE" : "PLAY"}</span>
            </button>
            <button type="button" onClick={() => step(-1)} disabled={pinned && active === 0} aria-label="Previous project" className={arrow}>
              <span aria-hidden="true" className="text-lg">←</span>
            </button>
            <span className="min-w-[58px] text-center font-mono text-[11px] tracking-[0.14em] text-ink-faint tabular-nums max-[359px]:hidden">
              {pad(active + 1)} / {pad(count)}
            </span>
            <button type="button" onClick={() => step(1)} disabled={pinned && active === count - 1} aria-label="Next project" className={arrow}>
              <span aria-hidden="true" className="text-lg">→</span>
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="relative h-[calc(var(--cw)*1.29)] w-full">
            {/* The name hangs over the far side of the ring, in front of the cards passing behind it. */}
            <div className="pointer-events-none absolute inset-x-0 top-[calc(var(--cw)*0.1)] z-10 grid justify-items-center text-center">
              {projects.map((project, index) => {
                const current = index === active;
                return (
                  <div
                    key={project.slug}
                    aria-hidden={!current}
                    className={`col-start-1 row-start-1 flex flex-col items-center transition-[opacity,transform,filter] duration-500 ease-out ${
                      current ? "opacity-100" : "translate-y-[0.5em] opacity-0 blur-[6px]"
                    }`}
                  >
                    <p className="m-0 font-mono text-[11px] tracking-[0.16em] text-ink-faint uppercase">{project.goal} · {project.kind}</p>
                    <h3 className="mt-[0.12em] mb-0 font-serif text-[min(calc(var(--cw)*0.215),12.5vw)] leading-[0.95] tracking-[-0.035em] whitespace-nowrap">
                      {project.name}
                    </h3>
                  </div>
                );
              })}
            </div>

            <div
              ref={areaRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
              className="absolute inset-0 touch-pan-y select-none [perspective-origin:50%_calc(var(--cw)*0.86)] [perspective:calc(var(--cw)*2.8)]"
            >
              {/* Where the front card meets the floor: a wide soft pool and a tighter
                  contact shadow, both easing off while a card is between places. */}
              <div ref={floorRef} aria-hidden="true">
                <div className="absolute top-[calc(var(--cw)*1.13)] left-1/2 h-[calc(var(--cw)*0.3)] w-[calc(var(--cw)*1.5)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(23,50,43,.16),transparent)]" />
                <div className="absolute top-[calc(var(--cw)*1.185)] left-1/2 h-[calc(var(--cw)*0.09)] w-[calc(var(--cw)*0.98)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(23,50,43,.3),transparent)] blur-[5px]" />
              </div>
              <div
                ref={ringRef}
                className="absolute top-[calc(var(--cw)*0.86)] left-1/2 [transform:translateZ(calc(var(--cw)*-1.3))] [transform-style:preserve-3d]"
              >
                {/* A dial lying in the ring's plane and turning with it, with a longer mark under each card. */}
                <div
                  ref={dialRef}
                  aria-hidden="true"
                  style={{ transform: dialTransform(0, count) }}
                  className="absolute top-0 left-0 [transform-style:preserve-3d]"
                >
                  {Array.from({ length: count * TICKS_PER_CARD }, (_, index) => {
                    const station = index % TICKS_PER_CARD === 0;
                    return (
                      <span
                        key={index}
                        style={{
                          transform: `translate(-50%, -50%) rotateY(${((index * 360) / (count * TICKS_PER_CARD)).toFixed(3)}deg) translateZ(calc(var(--cw) * ${RADIUS})) rotateX(90deg)`,
                        }}
                        className={`absolute top-0 left-0 bg-accent ${
                          station ? "h-[calc(var(--cw)*0.13)] w-[2px] opacity-70" : "h-[calc(var(--cw)*0.055)] w-px opacity-40"
                        }`}
                      />
                    );
                  })}
                </div>
                {projects.map((project, index) => {
                  const current = index === active;
                  return (
                    <button
                      key={project.slug}
                      ref={(element) => {
                        cardRefs.current[index] = element;
                      }}
                      type="button"
                      // The arrows above are the keyboard route; the cards
                      // overlap and half of them face away at any moment.
                      tabIndex={-1}
                      aria-label={current ? `Open ${project.name}` : `Show ${project.name}`}
                      data-cursor={current ? "Open" : "Show"}
                      onClick={() => onCardClick(index)}
                      style={place(wrap(index, count), count)}
                      // No box-shadow here: inside the 3D ring it is cut off at the
                      // card's edges. The floor shadow below does that job.
                      className={`absolute top-0 left-0 aspect-[16/10] w-[var(--cw)] cursor-pointer overflow-hidden rounded-[14px] border-0 bg-paper-deep p-0 ring-1 transition-shadow duration-500 will-change-transform ${
                        current ? "ring-accent/60" : "ring-paper-edge/70"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 62vw, (max-width: 1024px) 400px, 540px"
                        className="object-cover object-top"
                      />
                      {index === moving && (
                        <span className="absolute inset-0">
                          <ProjectMotion video={project.video} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div>
          {/* One segment per project, in place of a plain rule above the description. */}
          <div aria-hidden="true" className="mb-5 flex gap-1.5">
            {projects.map((project, index) => (
              <span
                key={project.slug}
                className={`h-px flex-1 origin-left transition-[background-color,transform] duration-500 ${
                  index === active ? "scale-y-[3] bg-accent" : "bg-paper-line"
                }`}
              />
            ))}
          </div>
          <div className="grid" aria-live={pinned || playing ? "off" : "polite"}>
            {projects.map((project, index) => {
              const current = index === active;
              return (
                <article
                  key={project.slug}
                  inert={!current}
                  className={`col-start-1 row-start-1 grid items-end gap-x-[clamp(32px,5vw,72px)] gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto] ${
                    current ? "opacity-100 transition-opacity duration-500" : "invisible opacity-0"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="m-0 font-serif text-[clamp(21px,2vw,27px)] leading-[1.15] tracking-[-0.01em]">{project.tagline}</p>
                    <p className="mt-2.5 mb-0 max-w-[62ch] text-[15px] leading-[1.6] text-ink-muted">{project.description}</p>
                    <p className="mt-3 mb-0 font-mono text-[11px] leading-[1.7] tracking-[0.08em] text-ink-faint uppercase">
                      Made for {project.madeFor}
                      <br />
                      Includes {project.includes.join(" · ")}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <ButtonLink
                      href={`/contact?like=${project.slug}`}
                      data-cursor="Start"
                      data-analytics-event="Contact Clicked"
                      data-analytics-location="home showcase"
                      data-analytics-label={project.name}
                    >
                      Start something like this
                    </ButtonLink>
                    <Link
                      href={`/work/${project.slug}`}
                      data-cursor="Open"
                      data-analytics-event="Work Clicked"
                      data-analytics-location="home showcase"
                      data-analytics-project={project.name}
                      data-analytics-destination="case study"
                      className="tap border-b-[1.5px] border-ink/40 pb-1 text-[15px] font-semibold text-ink"
                    >
                      See the full design →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
