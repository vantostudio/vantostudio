"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { WhatsAppMark } from "@/components/ui/BrandMarks";
import { askLimits, askSources, askStarters } from "@/data/assistant";
import { whatsappLink } from "@/data/site";

/** The same assistant, shown the way each place it lives would show it. */
type Channel = "web" | "whatsapp";

type Turn = { role: "user" | "assistant"; content: string; sample?: boolean };

const GREETING = "Hello. I’m the kind of assistant Vanto builds, trained on this studio. Ask me what you would ask us.";
const OFFLINE = "The live assistant is resting right now. Tap one of the quick questions for a sample answer, or ask us on WhatsApp.";
const FAILED = "That one did not go through. Try again, or ask us on WhatsApp.";

function Avatar() {
  return (
    <span aria-hidden="true" className="relative grid size-7 shrink-0 place-items-center rounded-full bg-accent-fill text-ink">
      <span className="font-serif text-[15px] leading-none">V</span>
      <span className="absolute right-0 bottom-0 size-2 rounded-full border-2 border-ink-soft bg-accent" />
    </span>
  );
}

function Bubble({ turn, channel }: { turn: Turn; channel: Channel }) {
  const whatsapp = channel === "whatsapp";
  if (turn.role === "user") {
    return (
      <p
        className={`m-0 max-w-[85%] self-end px-4 py-2.5 text-[15px] leading-[1.55] break-words whitespace-pre-wrap ${
          whatsapp ? "rounded-xl rounded-tr-sm bg-[#d9fdd3] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]" : "rounded-2xl rounded-br-md bg-accent-fill text-ink"
        }`}
      >
        <span className="sr-only">You: </span>
        {turn.content}
        {whatsapp && <span aria-hidden="true" className="ml-2 align-[-1px] text-[11px] tracking-[-0.15em] text-[#53bdeb]">✓✓</span>}
      </p>
    );
  }
  return (
    <div className="flex max-w-[92%] items-end gap-2 self-start">
      {!whatsapp && <Avatar />}
      <div
        className={`min-w-0 px-4 py-2.5 ${
          whatsapp ? "rounded-xl rounded-tl-sm bg-white shadow-[0_1px_0.5px_rgba(11,20,26,.13)]" : "rounded-2xl rounded-bl-md border border-paper/14 bg-paper/4"
        }`}
      >
        {turn.sample && <p className={`mb-1 font-mono text-[9px] tracking-[0.1em] ${whatsapp ? "text-[#667781]" : "text-paper/55"}`}>SAMPLE ANSWER</p>}
        <p className={`m-0 text-[15px] leading-[1.55] break-words whitespace-pre-wrap ${whatsapp ? "text-[#111b21]" : "text-paper/85"}`}>
          <span className="sr-only">Vanto: </span>
          {turn.content}
        </p>
      </div>
    </div>
  );
}

/**
 * The studio's own assistant, running live. It is the demonstration for the
 * AI assistants service, so it stays small: a handful of turns, then a hand
 * over to the brief or WhatsApp, the way a client's assistant would.
 */
export function AskVanto() {
  const inputId = useId();
  const logRef = useRef<HTMLDivElement>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  // A notice is shown in the log but never sent back as conversation history.
  const [notice, setNotice] = useState("");
  // Set once the server says no model is configured; from then on the quick
  // questions answer from their written samples instead of calling it again.
  const [offline, setOffline] = useState(false);
  const [channel, setChannel] = useState<Channel>("web");
  const whatsapp = channel === "whatsapp";

  const asked = turns.filter((turn) => turn.role === "user").length;
  const finished = asked >= askLimits.turns && !busy;
  const unused = askStarters.filter((starter) => !turns.some((turn) => turn.content === starter.question));

  // Keep the newest words in view while an answer streams in.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [turns, notice, busy]);

  const ask = async (question: string) => {
    const content = question.trim().slice(0, askLimits.message);
    if (!content || busy || finished) return;
    const sample = askStarters.find((starter) => starter.question === content)?.sample;
    const history: Turn[] = [...turns, { role: "user", content }];
    const answerFromSample = () => {
      if (sample) setTurns([...history, { role: "assistant", content: sample, sample: true }]);
      else {
        setTurns(turns);
        setDraft(content);
        setNotice(OFFLINE);
      }
    };

    setTurns(history);
    setDraft("");
    setNotice("");
    if (asked === 0) track("Assistant Used", { location: "services" });
    if (offline) return answerFromSample();

    setBusy(true);
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content: text }) => ({ role, content: text })) }),
      });
      if (response.status === 503) {
        setOffline(true);
        return answerFromSample();
      }
      if (!response.ok || !response.body) {
        setTurns(turns);
        setDraft(content);
        setNotice(response.status === 429 ? "The assistant is busy. Try again in a few minutes." : FAILED);
        return;
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setTurns([...history, { role: "assistant", content: reply }]);
      }
      if (!reply.trim()) {
        // Nothing came back: drop the question rather than leave it unanswered.
        setTurns(turns);
        setNotice("I can only help with Vanto’s work. For anything else, ask us on WhatsApp.");
      }
    } catch {
      // A reply cut off part-way is discarded, not shown as if it were whole.
      setTurns(turns);
      setDraft(content);
      setNotice(FAILED);
    } finally {
      setBusy(false);
    }
  };

  const waiting = busy && turns[turns.length - 1]?.role === "user";

  return (
    <div className="flex h-full min-w-0 flex-col rounded-[22px] border border-paper/14 bg-ink-soft">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5 border-b border-paper/12 px-[clamp(14px,2.4vw,26px)] py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          {whatsapp ? <WhatsAppMark className="size-7" /> : <Avatar />}
          <div className="min-w-0">
            <p className="m-0 font-serif text-[22px] leading-none tracking-[-0.02em]">Ask Vanto</p>
            <p className="mt-1.5 mb-0 font-mono text-[10px] tracking-[0.08em] whitespace-nowrap text-paper/60">
              {offline ? "SAMPLE ANSWERS" : "LIVE · AI"}
              {asked > 0 && <span aria-label={`${asked} of ${askLimits.turns} questions used`}> · {asked}/{askLimits.turns}</span>}
            </p>
          </div>
        </div>
        {/* One assistant, two places it answers. Switching re-dresses the
            conversation; nothing is sent to WhatsApp. */}
        <div role="group" aria-label="Preview the assistant on" className="flex shrink-0 rounded-[10px] border border-paper/18 p-0.5">
          {(["web", "whatsapp"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={channel === option}
              data-cursor="View"
              onClick={() => setChannel(option)}
              className={`rounded-lg px-2.5 py-1.5 transition-colors ${channel === option ? "bg-accent-fill text-ink" : "text-paper/65 hover:text-paper"}`}
            >
              <span className="text-xs leading-none font-medium whitespace-nowrap">{option === "web" ? "Website" : "WhatsApp"}</span>
            </button>
          ))}
        </div>
      </div>

      {/* What it was trained on: the point of the demo, said once. */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-paper/12 px-[clamp(18px,2.4vw,26px)] py-2.5">
        <span className="font-mono text-[9px] tracking-[0.12em] text-paper/55">TRAINED ON</span>
        {askSources.map((source) => (
          <span key={source} className="rounded-full border border-paper/18 px-2 py-0.5 text-[11px] leading-[1.5] text-paper/75">
            {source}
          </span>
        ))}
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-busy={busy}
        aria-label="Conversation with the Vanto assistant"
        tabIndex={0}
        className={`flex h-[clamp(240px,42svh,320px)] flex-col overflow-y-auto overscroll-contain px-[clamp(14px,2vw,22px)] py-4 transition-colors duration-300 ${whatsapp ? "gap-2 bg-[#efeae2]" : "gap-3"}`}
      >
        <Bubble channel={channel} turn={{ role: "assistant", content: GREETING }} />
        {turns.map((turn, index) => (
          <Bubble key={index} channel={channel} turn={turn} />
        ))}
        {waiting && (
          <div className="flex items-end gap-2 self-start" role="status" aria-label="Vanto is writing">
            {!whatsapp && <Avatar />}
            <span className={`flex gap-1 px-4 py-4 ${whatsapp ? "rounded-xl rounded-tl-sm bg-white" : "rounded-2xl rounded-bl-md border border-paper/14 bg-paper/4"}`}>
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="typing-dot size-1.5 rounded-full bg-paper" style={{ animationDelay: `${dot * 160}ms` }} />
              ))}
            </span>
          </div>
        )}
        {notice && (
          <p role="status" className={`m-0 max-w-[92%] self-start rounded-2xl border border-accent/35 px-4 py-2.5 text-sm leading-[1.55] ${whatsapp ? "bg-white text-[#111b21]" : "text-paper/80"}`}>
            {notice}
          </p>
        )}
        {finished && (
          <p className="m-0 self-start text-sm leading-[1.55] text-paper/65">
            That is the end of the demo. The buttons below pick it up with a person.
          </p>
        )}
      </div>

      {/* Quick questions stay within reach; each one leaves once it is asked. */}
      {!finished && unused.length > 0 && (
        <div className="flex gap-2 overflow-x-auto px-[clamp(12px,1.6vw,16px)] pt-1 pb-3 [scrollbar-width:none]">
          {unused.map((starter) => (
            <button
              key={starter.question}
              type="button"
              data-cursor="Ask"
              disabled={busy}
              onClick={() => void ask(starter.question)}
              className="shrink-0 rounded-full border border-paper/22 px-3.5 py-2 text-paper/85 hover:border-paper disabled:opacity-50"
            >
              <span className="text-[13px] leading-none font-medium whitespace-nowrap">{starter.question}</span>
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void ask(draft);
        }}
        className="flex gap-2 border-t border-paper/12 p-[clamp(12px,1.6vw,16px)]"
      >
        <label htmlFor={inputId} className="sr-only">Your question</label>
        <input
          id={inputId}
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={askLimits.message}
          disabled={finished}
          autoComplete="off"
          enterKeyHint="send"
          placeholder={finished ? "Demo finished" : "Ask a question…"}
          className="field-control min-w-0 flex-1 rounded-[10px] border-[1.5px] border-paper/20 bg-paper/4 px-3.5 py-3 text-base text-paper outline-none focus:border-accent disabled:opacity-50"
        />
        <button
          type="submit"
          data-cursor="Send"
          aria-label="Send"
          disabled={busy || finished || !draft.trim()}
          className="grid size-[50px] shrink-0 place-items-center rounded-[10px] bg-accent-fill text-ink disabled:opacity-45"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-paper/12 px-[clamp(18px,2.4vw,26px)] py-3.5 text-sm">
        <span className="text-paper/60">Rather talk to a person?</span>
        <Link
          href="/contact?need=assistants"
          data-cursor="Start"
          data-analytics-event="Contact Clicked"
          data-analytics-location="ask vanto"
          className="border-b-[1.5px] border-paper/40 pb-0.5 font-semibold text-paper hover:border-paper"
        >
          Start a brief →
        </Link>
        <a
          href={whatsappLink("Hello Vanto, I tried the assistant on your site and have a question.")}
          target="_blank"
          rel="noreferrer"
          data-cursor="Chat"
          data-analytics-event="WhatsApp Handoff"
          data-analytics-location="ask vanto"
          className="border-b-[1.5px] border-paper/40 pb-0.5 font-semibold text-paper hover:border-paper"
        >
          <WhatsAppMark className="mr-1.5 inline size-4 align-[-3px]" />
          WhatsApp ↗
        </a>
      </div>
    </div>
  );
}
