import type { ReactNode } from "react";

/**
 * A plain screen frame: rounded corners, a hairline edge and a soft shadow.
 * No fake browser chrome — the domain is shown as a caption under the frame,
 * where it reads as a credit rather than a simulated address bar.
 */
export function BrowserFrame({
  domain,
  children,
  light = false,
  className = "",
}: {
  domain: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <figure className="m-0">
      <div
        className={`overflow-hidden rounded-[18px] ring-1 ${
          light
            ? "bg-paper-deep ring-paper-edge/70 shadow-[0_24px_60px_-24px_rgba(23,50,43,.35)]"
            : "bg-ink-soft ring-paper-edge/70 shadow-[0_28px_70px_-28px_rgba(23,50,43,.4)]"
        } ${className}`}
      >
        {children}
      </div>
      <figcaption
        className={`mt-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] ${
          light ? "text-ink-faint" : "text-paper/45"
        }`}
      >
        <span aria-hidden="true" className={`inline-block size-1.5 rounded-full ${light ? "bg-paper-muted" : "bg-paper/30"}`} />
        {domain}
      </figcaption>
    </figure>
  );
}
