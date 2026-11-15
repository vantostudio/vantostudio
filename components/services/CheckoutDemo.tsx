"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Method = "mpesa" | "card";

const STEP_MS = 3000;
const TOTAL = "KES 7,800";

/** What happens at each step, told from the shop owner's side. */
const flows: Record<Method, readonly string[]> = {
  mpesa: [
    "Customer chooses M-Pesa",
    "Enters their number",
    "Approves with their PIN, on their own phone",
    "Paid. Receipt sent, order in your admin",
  ],
  card: [
    "Customer chooses card",
    "Enters card details",
    "Their bank confirms the payment",
    "Paid. Receipt sent, order in your admin",
  ],
};

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeToMotion = (onChange: () => void) => {
  const query = matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// Brand marks are shown at their own proportions and never recoloured.
function MpesaMark({ className = "h-5" }: { className?: string }) {
  return <Image src="/logos/mpesa.svg" alt="M-Pesa" width={502} height={184} unoptimized className={`w-auto ${className}`} />;
}

function CardMarks({ className = "h-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-2">
      <Image src="/logos/visa.svg" alt="Visa" width={1000} height={325} unoptimized className={`w-auto ${className}`} />
      <Image src="/logos/mastercard.svg" alt="Mastercard" width={999} height={618} unoptimized className={`w-auto ${className}`} />
    </span>
  );
}

function Line({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-3 py-2 text-[13px] ${strong ? "font-semibold" : ""}`}>
      <span className={strong ? "" : "text-ink-muted"}>{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}

function ScreenButton({ children }: { children: React.ReactNode }) {
  return <div className="rounded-[10px] bg-accent-fill px-4 py-3 text-center text-sm font-semibold text-ink">{children}</div>;
}

function FakeField({ label, value, mark }: { label: string; value: string; mark?: React.ReactNode }) {
  return (
    <div>
      <p className="m-0 font-mono text-[9px] tracking-[0.1em] text-ink-faint uppercase">{label}</p>
      <div className="mt-1.5 flex items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-paper-line bg-paper-card px-3 py-2.5 text-sm font-medium tracking-[0.03em]">
        <span>{value}</span>
        {mark}
      </div>
    </div>
  );
}

/**
 * A scripted walk through a checkout: what the customer sees on their phone
 * beside what it means for the shop. Nothing is charged and nothing typed is
 * kept — it plays while in view, and any tap hands control to the visitor.
 */
export function CheckoutDemo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [method, setMethod] = useState<Method>("mpesa");
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const reduced = useSyncExternalStore(subscribeToMotion, () => matchMedia(REDUCED_QUERY).matches, () => false);
  const steps = flows[method];
  const last = steps.length - 1;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Advances only while on screen, and never for visitors who asked for less
  // motion or who have taken over the steps themselves.
  const playing = visible && !held && !reduced;
  const duration = step === last ? STEP_MS * 1.5 : STEP_MS;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((current) => (current + 1) % (last + 1)), duration);
    return () => clearTimeout(timer);
  }, [playing, step, last, duration]);

  const choose = (next: Method) => {
    setHeld(true);
    setMethod(next);
    setStep(0);
  };

  return (
    <div ref={rootRef} className="flex h-full min-w-0 flex-col rounded-[22px] border border-paper/14 bg-ink-soft">
      <div className="flex items-center justify-between gap-3 border-b border-paper/12 px-[clamp(18px,2.4vw,26px)] py-4">
        <span className="font-serif text-[22px] leading-none tracking-[-0.02em]">Checkout</span>
        <span className="font-mono text-[10px] tracking-[0.1em] whitespace-nowrap text-paper/60">DEMO · NO CHARGE</span>
      </div>

      <div className="grid flex-1 items-center gap-[clamp(20px,3vw,32px)] p-[clamp(18px,2.4vw,26px)] sm:grid-cols-[minmax(0,250px)_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,250px)_minmax(0,1fr)]">
        {/* The customer's phone. */}
        <div className="mx-auto w-full max-w-[250px] rounded-[30px] border-[5px] border-deep bg-paper p-1 text-ink shadow-[0_24px_50px_-28px_rgba(23,50,43,.55)]">
          <div className="mx-auto mt-1 h-1 w-12 rounded-full bg-paper-line" aria-hidden="true" />
          <div key={`${method}-${step}`} className="step-in flex h-[330px] flex-col px-3.5 pt-4 pb-3.5">
            {step === 0 && (
              <>
                <p className="m-0 font-mono text-[9px] tracking-[0.12em] text-ink-faint">KAIROS · CHECKOUT</p>
                <div className="mt-1.5 divide-y divide-paper-line border-b border-paper-line">
                  <Line label="Kilindini Open Heart" value="KES 7,500" />
                  <Line label="Delivery, Nairobi" value="KES 300" />
                </div>
                <p className="mt-3 mb-1.5 font-mono text-[9px] tracking-[0.12em] text-ink-faint">PAY WITH</p>
                <div className="flex flex-col gap-1.5" role="radiogroup" aria-label="Payment method">
                  {(["mpesa", "card"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={method === option}
                      data-cursor="Pick"
                      onClick={() => choose(option)}
                      className={`flex h-11 items-center justify-between gap-2 rounded-[10px] border-[1.5px] bg-paper-card px-3 text-left ${
                        method === option ? "border-accent" : "border-paper-line"
                      }`}
                    >
                      {option === "mpesa" ? <MpesaMark /> : <CardMarks />}
                      <span
                        aria-hidden="true"
                        className={`grid size-4 place-items-center rounded-full border-[1.5px] ${method === option ? "border-accent" : "border-paper-line"}`}
                      >
                        {method === option && <span className="size-2 rounded-full bg-accent" />}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-auto">
                  <ScreenButton>Pay {TOTAL}</ScreenButton>
                </div>
              </>
            )}

            {step === 1 && method === "mpesa" && (
              <>
                <MpesaMark className="h-6 self-start" />
                <p className="mt-4 mb-0 font-serif text-[24px] leading-[1.05] tracking-[-0.02em]">Pay {TOTAL}</p>
                <div className="mt-4">
                  <FakeField label="M-Pesa number" value="0712 345 678" />
                </div>
                <p className="mt-2.5 mb-0 text-xs leading-[1.5] text-ink-muted">A payment request goes to this phone.</p>
                <div className="mt-auto">
                  <ScreenButton>Send request</ScreenButton>
                </div>
              </>
            )}
            {step === 1 && method === "card" && (
              <>
                <CardMarks className="h-5" />
                <p className="mt-4 mb-0 font-serif text-[24px] leading-[1.05] tracking-[-0.02em]">Pay {TOTAL}</p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <FakeField
                    label="Card number"
                    value="4242 •••• •••• 4242"
                    mark={<Image src="/logos/visa.svg" alt="" width={1000} height={325} unoptimized className="h-3 w-auto" />}
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <FakeField label="Expiry" value="08 / 28" />
                    <FakeField label="CVC" value="•••" />
                  </div>
                </div>
                <div className="mt-auto">
                  <ScreenButton>Pay now</ScreenButton>
                </div>
              </>
            )}

            {step === 2 && (
              <div className="my-auto rounded-2xl border border-paper-line bg-paper-card p-4 text-center">
                {method === "mpesa" ? <MpesaMark className="mx-auto h-6" /> : <CardMarks className="h-5 justify-center" />}
                <p className="mt-4 mb-0 text-sm leading-[1.5] font-medium">
                  {method === "mpesa" ? `Pay ${TOTAL} to KAIROS?` : "Confirm this payment with your bank"}
                </p>
                <p className="mt-3 mb-0 text-xl tracking-[0.45em] text-ink-muted" aria-label={method === "mpesa" ? "PIN entered" : "Code entered"}>
                  {method === "mpesa" ? "••••" : "••••••"}
                </p>
                <p className="mt-3 mb-0 text-xs leading-[1.5] text-ink-muted">
                  {method === "mpesa" ? "The PIN is typed into M-Pesa, never into the website." : "A one-time code from the customer’s bank."}
                </p>
              </div>
            )}

            {step === 3 && (
              <>
                <span className="grid size-11 place-items-center rounded-full bg-accent-fill text-ink" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <p className="mt-4 mb-0 font-serif text-[26px] leading-[1.05] tracking-[-0.02em]">Order confirmed.</p>
                <div className="mt-3 divide-y divide-paper-line border-y border-paper-line">
                  <Line label="Paid" value={TOTAL} strong />
                  <Line label="With" value={method === "mpesa" ? "M-Pesa" : "Visa ending 4242"} />
                  <Line label="Receipt" value="SMS and email" />
                </div>
                <p className="mt-auto mb-0 text-xs leading-[1.5] text-ink-muted">Delivery updates follow on WhatsApp.</p>
              </>
            )}
          </div>
        </div>

        {/* The same steps from the shop's side; each row jumps to that screen. */}
        <ol className="m-0 flex min-w-0 list-none flex-col p-0" aria-label="Checkout steps">
          {steps.map((label, index) => {
            const current = index === step;
            return (
              <li key={label} className="relative border-t border-paper/12 last:border-b">
                <button
                  type="button"
                  aria-current={current ? "step" : undefined}
                  data-cursor="Show"
                  onClick={() => {
                    setHeld(true);
                    setStep(index);
                  }}
                  className={`flex w-full items-baseline gap-3 py-3 text-left transition-colors ${
                    current ? "text-paper" : "text-paper/55 hover:text-paper/85"
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.1em]">0{index + 1}</span>
                  <span className={`text-sm leading-[1.4] ${current ? "font-semibold" : ""}`}>{label}</span>
                </button>
                {current && playing && (
                  <span
                    key={`${method}-${step}`}
                    aria-hidden="true"
                    className="absolute top-[-1px] left-0 h-[2px] w-full origin-left bg-accent"
                    style={{ animation: `demo-progress ${duration}ms linear both` }}
                  />
                )}
              </li>
            );
          })}
          <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4">
            <span className="flex items-center gap-3">
              <MpesaMark className="h-[18px]" />
              <CardMarks className="h-[14px]" />
            </span>
            {held && !reduced && (
              <button
                type="button"
                data-cursor="Play"
                onClick={() => {
                  setStep(0);
                  setHeld(false);
                }}
                className="border-b border-paper/40 pb-0.5 text-paper/85 hover:border-paper"
              >
                <span className="text-[13px] font-medium">Replay ↻</span>
              </button>
            )}
          </li>
        </ol>
      </div>
    </div>
  );
}
