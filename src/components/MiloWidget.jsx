import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Maximize2,
  Minimize2,
  Minus,
  RotateCcw,
  Send,
  Square,
  X,
} from "lucide-react";
import MiloMascot from "./MiloMascot";
import { askMilo } from "../utils/miloService";

const DESKTOP_WELCOME =
  "Hey there! I'm Milo—part-time puppy, full-time brainiac. Ask me about Krushil's Data & AI work, live weather/time, coding, math, jokes, or chat in English, Hindi, or Gujarati!";
const MOBILE_WELCOME =
  "Hey! I'm Milo—ask about Krushil's work, coding, jokes, or live city weather!";

const SUGGESTED_PROMPTS = [
  "Who is Krushil Modi?",
  "Show strongest projects",
  "Weather in Ahmedabad",
  "Tell me a joke",
  "Explain machine learning",
  "Hindi mein hello bolo!",
];

function isSafeHref(url) {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function renderInlineMarkdown(text) {
  const parts = [];
  const regex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/g;
  let lastIdx = 0;
  let match;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    if (match[2] && match[3] && isSafeHref(match[3])) {
      parts.push(
        <a
          key={key++}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline text-[var(--accent-strong)]"
        >
          {match[2]}
        </a>,
      );
    } else if (match[4]) {
      parts.push(<strong key={key++}>{match[4]}</strong>);
    } else if (match[5]) {
      parts.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-mono"
        >
          {match[5]}
        </code>,
      );
    } else if (match[6]) {
      parts.push(<em key={key++}>{match[6]}</em>);
    } else {
      parts.push(match[0]);
    }
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }
  return parts;
}

function SafeMarkdown({ content }) {
  const lines = String(content || "").split(/\r?\n/);
  const blocks = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <pre
          key={k++}
          className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-mono overflow-x-auto my-1.5"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    // Markdown table
    if (line.trim().startsWith("|") && i + 1 < lines.length && lines[i + 1].includes("---")) {
      const parseRow = (r) =>
        r
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        bodyRows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push(
        <div key={k++} className="overflow-x-auto my-1.5 rounded-xl border border-[var(--border-subtle)]">
          <table className="w-full text-[11px] border-collapse">
            <thead className="bg-[var(--bg-elevated)]">
              <tr>
                {headers.map((h, hi) => (
                  <th key={hi} className="px-2.5 py-1.5 text-left font-semibold text-[var(--accent-strong)] border-b border-[var(--border-subtle)]">
                    {renderInlineMarkdown(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, ri) => (
                <tr key={ri} className="border-b last:border-b-0 border-[var(--border-subtle)]">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-2.5 py-1.5 text-[var(--text-primary)]">
                      {renderInlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Markdown headings
    const headingMatch = line.match(/^\s*#{1,4}\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <div key={k++} className="font-bold text-[var(--text-primary)] pt-1.5 text-[12.5px] sm:text-[13px]">
          {renderInlineMarkdown(headingMatch[1])}
        </div>,
      );
      i++;
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={k++} className="list-disc pl-4 space-y-1 my-1">
          {items.map((it, idx) => (
            <li key={idx}>{renderInlineMarkdown(it)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={k++} className="list-decimal pl-4 space-y-1 my-1">
          {items.map((it, idx) => (
            <li key={idx}>{renderInlineMarkdown(it)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    if (!line.trim()) {
      i++;
      continue;
    }

    blocks.push(
      <p key={k++} className="my-1 leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>,
    );
    i++;
  }

  return <div className="space-y-1">{blocks}</div>;
}

export default function MiloWidget({
  open,
  onOpen,
  onClose,
  onTriggerAction,
  actionLabels,
  hideLauncher = false,
}) {
  const getInitialGreeting = () =>
    typeof window !== "undefined" && window.innerWidth < 500
      ? MOBILE_WELCOME
      : DESKTOP_WELCOME;

  const [messages, setMessages] = useState([
    {
      id: "milo-welcome",
      role: "assistant",
      text: getInitialGreeting(),
      mood: "happy",
      actions: ["navigate_projects", "open_resume_view"],
    },
  ]);
  const [mood, setMood] = useState("happy");
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [lastQuestion, setLastQuestion] = useState("");
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  const [modeStatus, setModeStatus] = useState("standby");

  const listRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const convGenRef = useRef(0);
  const idleTimerRef = useRef(null);

  const resetIdleTimer = () => {
    clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      if (!loading) setMood("sleepy");
    }, 45000);
  };

  useEffect(() => {
    resetIdleTimer();
    return () => clearTimeout(idleTimerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, open, loading]);

  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open, minimized]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Mobile virtual keyboard height awareness
  useEffect(() => {
    if (!open || typeof window === "undefined" || !window.visualViewport) return undefined;
    const vv = window.visualViewport;
    const updateOffset = () => {
      const diff = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      setKeyboardOffset(diff > 80 ? diff : 0);
    };
    vv.addEventListener("resize", updateOffset);
    vv.addEventListener("scroll", updateOffset);
    return () => {
      vv.removeEventListener("resize", updateOffset);
      vv.removeEventListener("scroll", updateOffset);
    };
  }, [open]);

  const stopGeneration = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setLoading(false);
    setMood("curious");
  };

  const resetConversation = () => {
    convGenRef.current += 1;
    stopGeneration();
    setMessages([
      {
        id: `milo-welcome-${convGenRef.current}`,
        role: "assistant",
        text: getInitialGreeting(),
        mood: "happy",
        actions: ["navigate_projects", "open_resume_view"],
      },
    ]);
    setMood("happy");
    setLastQuestion("");
  };

  const submitQuestion = async (rawPrompt) => {
    const q = (rawPrompt ?? input).trim();
    if (!q || loading) return;

    const myGen = convGenRef.current;
    setLastQuestion(q);
    if (!rawPrompt) setInput("");
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", text: q }]);
    setLoading(true);
    setMood("thinking");

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const reply = await askMilo({
        question: q,
        history: messages,
        signal: controller.signal,
      });
      if (convGenRef.current !== myGen) return;
      setMood(reply.mood || "happy");
      setModeStatus(reply.provider || "verified-knowledge");
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: reply.answer,
          mood: reply.mood || "happy",
          actions: reply.actions || [],
          provider: reply.provider,
          canRetry: Boolean(reply.canRetry),
        },
      ]);
    } catch (err) {
      if (err?.name === "AbortError") {
        if (convGenRef.current === myGen) {
          setMessages((prev) => [
            ...prev,
            {
              id: `stop-${Date.now()}`,
              role: "assistant",
              text: "No worries—I paused that response. Ask me another question whenever you're ready!",
              mood: "curious",
              actions: [],
              canRetry: true,
            },
          ]);
        }
      } else if (convGenRef.current === myGen) {
        setMood("apologetic");
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            text: "Oops! I couldn't connect just now. Want to try again?",
            mood: "apologetic",
            actions: ["navigate_projects", "open_resume_view"],
            canRetry: true,
          },
        ]);
      }
    } finally {
      if (convGenRef.current === myGen) {
        setLoading(false);
        abortRef.current = null;
      }
    }
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked cleanly ignored
    }
  };

  return (
    <>
      {/* Dedicated Fluid Glass Milo Launcher on Desktop (skipped when inline launcher renders in App) */}
      {!open && !hideLauncher && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open Milo — Your Portfolio Companion"
          className="hidden lg:flex fixed bottom-5 right-5 z-40 items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full glass-nav-capsule text-[var(--text-primary)] hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all group"
        >
          <MiloMascot mood="happy" size={34} />
          <div className="text-left leading-tight">
            <div className="text-xs font-bold tracking-tight">Milo</div>
            <div className="text-[10.5px] text-[var(--text-muted)]">Portfolio Guide</div>
          </div>
        </button>
      )}

      {/* Minimized Pill */}
      {open && minimized && (
        <div
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-full glass-popover shadow-2xl"
        >
          <button
            type="button"
            onClick={() => setMinimized(false)}
            className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]"
          >
            <MiloMascot mood={mood} size={28} />
            <span>Milo</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Milo"
            className="bubble-btn w-6 h-6"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Fluid Glass Companion Panel */}
      {open && !minimized && (
        <aside
          role="dialog"
          aria-modal="false"
          aria-label="Milo — Your Portfolio Companion"
          style={{
            bottom: keyboardOffset ? `${keyboardOffset + 8}px` : undefined,
            maxHeight: keyboardOffset ? `calc(100dvh - ${keyboardOffset + 20}px)` : undefined,
          }}
          className={`fixed z-50 glass-popover rounded-[28px] shadow-2xl flex flex-col overflow-hidden transition-[width,height] duration-200 ${
            expanded
              ? "inset-x-3 bottom-3 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[520px] h-[min(86dvh,700px)]"
              : "inset-x-3 bottom-3 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[410px] h-[min(78dvh,590px)]"
          }`}
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 bg-[var(--bg-glass-subtle)] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <MiloMascot mood={loading ? "thinking" : mood} size={36} />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                  Milo — Your Portfolio Companion
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate">
                  {loading
                    ? "Thinking & checking verified info..."
                    : modeStatus.startsWith("gemini")
                      ? `Full AI Mode (${modeStatus}) · Live Tools`
                      : modeStatus === "quota-reached"
                        ? "Limited Mode (Free AI Quota Reached)"
                        : modeStatus === "key-not-configured"
                          ? "Limited Mode (Verified Portfolio + Open-Meteo)"
                          : "Portfolio Guide · Open-Meteo Weather & Time"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetConversation}
                title="New conversation"
                aria-label="Start new conversation"
                className="bubble-btn w-7 h-7"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                title={expanded ? "Compact size" : "Expand chat"}
                aria-label={expanded ? "Compact chat panel" : "Expand chat panel"}
                className="hidden sm:inline-flex bubble-btn w-7 h-7"
              >
                {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setMinimized(true)}
                title="Minimize"
                aria-label="Minimize Milo"
                className="bubble-btn w-7 h-7"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Close"
                aria-label="Close Milo"
                className="bubble-btn w-7 h-7"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Suggested Starters */}
          <div className="px-3.5 py-2 border-b border-[var(--border-subtle)] flex items-center gap-1.5 overflow-x-auto shrink-0">
            {SUGGESTED_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => submitQuestion(chip)}
                className="shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div
            ref={listRef}
            className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-3 text-xs sm:text-[13px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start items-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="pt-0.5 shrink-0">
                    <MiloMascot mood={msg.mood || "happy"} size={24} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[var(--accent-strong)] text-white dark:text-[#06101a] font-medium rounded-br-md"
                      : "bg-[var(--bg-secondary)]/85 border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-tl-md"
                  }`}
                >
                  {msg.role === "user" ? (
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  ) : (
                    <>
                      <SafeMarkdown content={msg.text} />

                      {/* Action Buttons + Copy + Retry */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-2 pt-1.5 border-t border-[var(--border-subtle)]/70">
                        {msg.actions?.map((act) => (
                          <button
                            key={act}
                            type="button"
                            onClick={() => onTriggerAction(act)}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)] hover:opacity-90 transition"
                          >
                            {actionLabels[act] || act} &rarr;
                          </button>
                        ))}

                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.text)}
                          aria-label="Copy response"
                          className="inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] ml-auto"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>

                        {msg.canRetry && lastQuestion && !loading && (
                          <button
                            type="button"
                            onClick={() => submitQuestion(lastQuestion)}
                            className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-full text-[var(--accent-strong)] hover:underline"
                          >
                            <RotateCcw className="w-3 h-3" aria-hidden="true" />
                            <span>Retry</span>
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] px-1">
                <MiloMascot mood="thinking" size={24} />
                <span>Milo is thinking...</span>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitQuestion();
            }}
            className="p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onFocus={() => setMood("curious")}
              onChange={(e) => {
                setInput(e.target.value);
                if (!loading) setMood("curious");
              }}
              placeholder="Ask about Krushil, ML, SQL, weather..."
              aria-label="Message Milo"
              className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {loading ? (
              <button
                type="button"
                onClick={stopGeneration}
                aria-label="Stop generating"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-rose-500 text-white hover:opacity-90 transition shrink-0"
              >
                <Square className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message to Milo"
                className="btn-primary w-9 h-9 p-0 disabled:opacity-45 shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            )}
          </form>
        </aside>
      )}
    </>
  );
}
