"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Loader2 } from "lucide-react";

export interface CopilotMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  source?: "ai" | "local";
}

interface AiCopilotDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  messages: CopilotMessage[];
  isThinking: boolean;
  onSend: (question: string) => void;
  hasApiKey: boolean;
  onOpenSettings: () => void;
}

const STARTER_PROMPTS = [
  "Explain this case simply",
  "Draft a 30-second CEO pitch",
  "What's the biggest blind spot?",
  "How can I verify this with SQL?",
];

function renderSimpleMarkdown(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const html = line
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/_(.+?)_/g, "<em class='opacity-80'>$1</em>");
    if (!line.trim()) return <div key={i} className="h-1.5" />;
    return (
      <p
        key={i}
        className="leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });
}

export function AiCopilotDrawer({
  isOpen,
  onOpen,
  onClose,
  messages,
  isThinking,
  onSend,
  hasApiKey,
  onOpenSettings,
}: AiCopilotDrawerProps) {
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    onSend(input.trim());
    setInput("");
  };

  return (
    <>
      {/* Material 3 Extended FAB */}
      {!isOpen && (
        <motion.button
          type="button"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onOpen}
          className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-14 px-5 rounded-[20px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] border border-[var(--md-primary)]/20 shadow-[var(--md-elevation-3)] font-semibold text-sm cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-[var(--md-primary)]" />
          Ask AI Copilot
        </motion.button>
      )}

      {/* M3 Floating Side Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="no-print fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[82vh] rounded-[28px] bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] shadow-[var(--md-elevation-3)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[var(--md-primary-container)]/60 border-b border-[var(--md-outline-variant)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[var(--md-on-surface)]">
                    AI Partner Copilot
                  </h3>
                  <button
                    type="button"
                    onClick={onOpenSettings}
                    className="text-[11px] font-medium text-[var(--md-primary)] hover:underline cursor-pointer"
                  >
                    {hasApiKey ? "Gemini 2.5 Flash Live" : "Local Mode · Add Gemini Key"}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 text-[var(--md-on-surface-variant)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--md-surface-low)]/60">
              {messages.length === 0 && (
                <div className="text-center py-6 space-y-4">
                  <p className="text-xs text-[var(--md-on-surface-variant)] px-4 leading-relaxed">
                    Ask anything about this case—simplify jargon, stress-test your logic, or write a crisp summary for leadership.
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5 px-2">
                    {STARTER_PROMPTS.map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => onSend(sp)}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] hover:border-[var(--md-primary)] text-[var(--md-on-surface)] transition-colors cursor-pointer"
                      >
                        {sp}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-[20px] px-4 py-2.5 text-xs space-y-1 ${
                      m.role === "user"
                        ? "bg-[var(--md-primary)] text-[var(--md-on-primary)] rounded-br-md"
                        : "bg-[var(--md-surface-lowest)] text-[var(--md-on-surface)] border border-[var(--md-outline-variant)] rounded-bl-md shadow-2xs"
                    }`}
                  >
                    {renderSimpleMarkdown(m.content)}
                    {m.role === "assistant" && m.source && (
                      <div className="pt-1 text-[10px] font-medium opacity-60">
                        {m.source === "ai" ? "Gemini 2.5 Flash" : "Smart Local Coach"}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="flex justify-start">
                  <div className="rounded-[20px] rounded-bl-md bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] px-4 py-3 text-xs text-[var(--md-on-surface-variant)] inline-flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--md-primary)]" />
                    Thinking…
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Chips + Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[var(--md-surface-lowest)] border-t border-[var(--md-outline-variant)] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                className="flex-1 rounded-full bg-[var(--md-surface-low)] border border-[var(--md-outline-variant)] px-4 py-2.5 text-xs text-[var(--md-on-surface)] focus:outline-none focus:border-[var(--md-primary)]"
              />
              <button
                type="submit"
                disabled={isThinking || !input.trim()}
                className="w-10 h-10 rounded-full bg-[var(--md-primary)] disabled:opacity-40 text-[var(--md-on-primary)] flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
