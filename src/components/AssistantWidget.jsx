import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, Send, Sparkles, X } from "lucide-react";
import { ALLOWLISTED_ACTIONS, queryPortfolioAssistant } from "../utils/assistantEngine";

const STARTERS = {
  recruiter: [
    "Give me a 30-second professional summary.",
    "Which projects demonstrate data engineering skills?",
    "Where can I view Krushil's resume?",
    "What certificates has he verified?",
  ],
  technical: [
    "Explain the Urban Heat PINN vs Ridge results.",
    "How was leakage audited in the Short-Form Video study?",
    "How does UPI FraudGuard work?",
    "Describe the Python + SQLite ETL pipeline.",
  ],
};

export default function AssistantWidget({
  isOpen,
  onToggleOpen,
  onNavigateSection,
  onOpenCaseStudyBySlug,
  onFilterCategory,
}) {
  const [mode, setMode] = useState("recruiter");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm Ask My Portfolio — an AI-assisted guide grounded strictly in Krushil Modi's verified public projects, resume, and credentials (not Krushil personally). Choose Recruiter or Technical mode below, or ask a question.",
      actions: ["filter_data_engineering", "open_resume_view", "navigate_pipeline"],
      provider: "verified-init",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [isOpen, messages]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onToggleOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onToggleOpen]);

  const executeSafeAction = (actionKey) => {
    const spec = ALLOWLISTED_ACTIONS[actionKey];
    if (!spec) return;
    if (spec.type === "scroll") {
      onNavigateSection(spec.target);
      onToggleOpen(false);
    } else if (spec.type === "case") {
      onOpenCaseStudyBySlug(spec.slug);
      onToggleOpen(false);
    } else if (spec.type === "filter") {
      onFilterCategory(spec.category);
      onNavigateSection("projects");
      onToggleOpen(false);
    } else if (spec.type === "external") {
      window.open(spec.href, "_blank", "noopener,noreferrer");
    }
  };

  const askQuestion = async (textOverride) => {
    const q = String(textOverride !== undefined ? textOverride : input).trim();
    if (!q || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setLoading(true);
    const res = await queryPortfolioAssistant(q, mode);
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: res.answer,
        actions: res.actions || [],
        provider: res.provider || "local-knowledge",
      },
    ]);
    setLoading(false);
  };

  return (
    <>
      {/* Unobtrusive Desktop Floating Assistant Bubble (mobile dock triggers it directly) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => onToggleOpen(true)}
          aria-label="Open Ask My Portfolio assistant"
          className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 glass-nav-capsule rounded-full px-4 py-2.5 items-center gap-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
        >
          <Sparkles className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <span>Ask My Portfolio</span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Ask My Portfolio AI Assistant"
          className="fixed inset-x-3 bottom-16 lg:inset-x-auto lg:bottom-5 lg:right-5 z-50 lg:w-[400px] max-h-[76vh] glass-popover rounded-3xl flex flex-col overflow-hidden shadow-2xl"
        >
          {/* Header + Mode Switch */}
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-full bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-strong)] shrink-0">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                  Ask My Portfolio (AI Guide)
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                  Grounded in verified records · Not personal messaging
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleOpen(false)}
              aria-label="Close portfolio assistant"
              className="bubble-btn w-7 h-7 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-4 py-2 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 bg-[var(--bg-secondary)]/35">
            <span className="text-[11px] font-medium text-[var(--text-muted)]">Mode:</span>
            <div className="inline-flex p-0.5 rounded-full bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              {["recruiter", "technical"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize transition ${
                    mode === m
                      ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation History */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col gap-1.5 ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[var(--accent-strong)] text-white dark:text-[#080c12] font-medium"
                      : "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.role === "assistant" && msg.actions?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 max-w-[95%]">
                    {msg.actions.map((ak) => {
                      const act = ALLOWLISTED_ACTIONS[ak];
                      if (!act) return null;
                      return (
                        <button
                          key={ak}
                          type="button"
                          onClick={() => executeSafeAction(ak)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-strong)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition"
                        >
                          <span>{act.label}</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {msg.role === "assistant" && msg.provider === "local-knowledge" && (
                  <span className="text-[10px] text-[var(--text-muted)] px-1">
                    Verified Knowledge Fallback (No external LLM API configured)
                  </span>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-[11px] text-[var(--text-muted)] px-2">Searching verified portfolio records...</div>
            )}
            <div ref={endRef} />
          </div>

          {/* Starter Prompts */}
          <div className="px-3 py-2 border-t border-[var(--border-subtle)] flex gap-1.5 overflow-x-auto">
            {STARTERS[mode].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askQuestion(q)}
                className="shrink-0 px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion();
            }}
            className="p-2.5 border-t border-[var(--border-subtle)] flex items-center gap-2"
          >
            <input
              type="text"
              maxLength={500}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Data Engineering, projects, SQL, certificates..."
              aria-label="Ask a question about Krushil Modi's portfolio"
              className="flex-1 bg-[var(--bg-secondary)]/60 border border-[var(--border-subtle)] rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="btn-primary py-2 px-3 rounded-xl disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>

          <div className="px-3.5 pb-2 text-[10px] text-[var(--text-muted)] text-center">
            AI/automated portfolio guide · May contain mistakes · Zero visitor data stored
          </div>
        </div>
      )}
    </>
  );
}
