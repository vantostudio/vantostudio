"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Nairobi" });

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 15_000);
  return () => clearInterval(timer);
};

/**
 * The time at the studio right now. Empty on the server and during
 * hydration, since the server's minute and the visitor's can differ.
 */
export function StudioClock({ prefix = "", suffix = "" }: { prefix?: string; suffix?: string }) {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => "");
  if (!time) return null;
  return (
    <>
      {prefix}
      <time className="tabular-nums">{time}</time>
      {suffix}
    </>
  );
}
