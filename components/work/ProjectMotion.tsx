"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";

const PREVIEW_RATE = 0.6;
const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribeToMotion(onChange: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function ProjectMotion({
  video,
  poster,
  alt = "",
  sizes = "(max-width: 768px) calc(100vw - 40px), (max-width: 1360px) calc(100vw - 10vw), 1128px",
  anchor = "object-top",
}: {
  video?: string;
  /** Omit to render the video alone, over a poster the caller already shows. */
  poster?: string;
  alt?: string;
  sizes?: string;
  /** Which part of the frame survives a crop. Match the poster underneath. */
  anchor?: "object-top" | "object-left-top";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const allowMotion = useSyncExternalStore(subscribeToMotion, () => matchMedia(motionQuery).matches, () => false);
  const source = allowMotion ? video : undefined;

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    // Set here as well as on the element's own event: when the file is already
    // cached, loadedmetadata fires before React hydrates and the handler never
    // runs, which left every preview playing at full speed.
    const applyRate = () => {
      element.playbackRate = PREVIEW_RATE;
    };
    applyRate();
    element.addEventListener("loadedmetadata", applyRate);

    // Phones refuse autoplay outright in iOS Low Power Mode and under Android's
    // data saver, and the rejection is silent — the card only ever showed its
    // poster. The refusal is lifted for the rest of the session by the first
    // real gesture, so retry then. It has to be a document-level listener: the
    // preview sits inside a link, so tapping the video itself navigates away.
    let waiting = false;
    const retry = () => {
      waiting = false;
      void element.play().catch(() => undefined);
    };
    const attempt = () => {
      element.play().catch(() => {
        if (waiting) return;
        waiting = true;
        document.addEventListener("pointerdown", retry, { once: true, passive: true });
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) attempt();
        else element.pause();
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeEventListener("loadedmetadata", applyRate);
      document.removeEventListener("pointerdown", retry);
      element.pause();
    };
  }, [source]);

  return (
    <div className={`relative size-full overflow-hidden ${poster ? "bg-paper-deep" : ""}`}>
      {poster && <Image src={poster} alt={alt} fill sizes={sizes} className={`object-cover ${anchor}`} />}
      {source && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className={`project-motion-video absolute inset-0 size-full object-cover ${anchor}`}
        >
          {/* H.264 first. Every browser decodes it, so Safari can never pick a
              WebM it then fails on — and it is the smaller file for most of
              these previews, which matters most on the phones that need it. */}
          <source src={source.replace(/\.webm$/, ".mp4")} type="video/mp4" />
          <source src={source} type="video/webm" />
        </video>
      )}
    </div>
  );
}
