"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  IoAlertCircleOutline,
  IoChatbubbleEllipsesOutline,
  IoClose,
  IoRefreshOutline,
  IoSend,
  IoSparkles,
  IoTrashOutline,
} from "react-icons/io5";
import type { ChatMessage } from "@/lib/ai/types";
import ChatMarkdown from "./ChatMarkdown";

interface UiMessage extends ChatMessage {
  id: string;
}

const WELCOME_MESSAGE: UiMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm Sayed Mohamed's AI Portfolio Assistant. Ask me about his skills, projects, services, or availability — in English or Arabic!",
};

const SUGGESTED_QUESTIONS = [
  "What are Sayed's main skills?",
  "Tell me about EduCore",
  "Is Sayed available for freelance or full-time?",
  "How can I contact Sayed?",
];

const MAX_INPUT_LENGTH = 1000;

function createMessageId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedMessages, setLastFailedMessages] = useState<
    ChatMessage[] | null
  >(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const hasUserMessages = messages.some((msg) => msg.role === "user");

  // Auto-scroll to the latest message or loading indicator
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, error, isOpen]);

  // Focus textarea when chat opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        textareaRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Close with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sendConversation = async (apiMessages: ChatMessage[]) => {
    setIsLoading(true);
    setError(null);
    setLastFailedMessages(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "Unable to get a response right now. Please try again.",
        );
      }

      const assistantMsg: UiMessage = {
        id: createMessageId(),
        role: "assistant",
        content: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(errorMessage);
      setLastFailedMessages(apiMessages);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async (overrideText?: string) => {
    const rawText = overrideText ?? input;
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: UiMessage = {
      id: createMessageId(),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!overrideText) {
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }

    // Exclude the static welcome message from API history
    const apiMessages: ChatMessage[] = nextMessages
      .filter((msg) => msg.id !== WELCOME_MESSAGE.id)
      .map(({ role, content }) => ({ role, content }));

    await sendConversation(apiMessages);
  };

  const handleRetry = () => {
    if (!lastFailedMessages || isLoading) return;
    void sendConversation(lastFailedMessages);
  };

  const handleClear = () => {
    if (isLoading) return;
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setLastFailedMessages(null);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        112,
      )}px`;
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="portfolio-chat-dialog"
            role="dialog"
            aria-label="Sayed Mohamed AI Portfolio Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-3 bottom-20 sm:inset-x-auto sm:right-5 sm:bottom-24 sm:w-[390px] h-[min(560px,calc(100dvh-7rem))] flex flex-col rounded-2xl bg-dark/95 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/50 overflow-hidden text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 text-primary flex items-center justify-center shrink-0">
                  <IoSparkles className="text-lg" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-white truncate">
                    Sayed&apos;s AI Assistant
                  </h2>
                  <p className="text-xs text-gray-400 truncate">
                    Ask about skills, projects &amp; hiring
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={!hasUserMessages || isLoading}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <IoTrashOutline className="text-base" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat assistant"
                  title="Close"
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <IoClose className="text-lg" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5"
              aria-live="polite"
            >
              {messages.map((message) => {
                const isUser = message.role === "user";
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      dir="auto"
                      className={`max-w-[85%] min-w-0 overflow-hidden rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        isUser
                          ? "bg-primary text-white rounded-br-sm whitespace-pre-wrap break-words"
                          : "bg-white/10 text-gray-100 border border-white/10 rounded-bl-sm"
                      }`}
                    >
                      {isUser ? (
                        message.content
                      ) : (
                        <ChatMarkdown content={message.content} />
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Suggested Questions */}
              {!hasUserMessages && !isLoading && (
                <div className="pt-1">
                  <p className="text-xs text-gray-400 mb-2">
                    Suggested questions:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void handleSend(question)}
                        className="text-left text-xs px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-gray-200 hover:border-primary hover:text-white hover:bg-primary/15 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
                  </div>
                </div>
              )}

              {/* Error Banner */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start justify-between gap-2 rounded-xl bg-red-500/10 border border-red-500/30 px-3 py-2.5 text-xs text-red-200"
                >
                  <div className="flex items-start gap-2">
                    <IoAlertCircleOutline
                      className="text-base text-red-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{error}</span>
                  </div>
                  {lastFailedMessages && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex items-center gap-1 text-xs font-medium text-white bg-white/10 hover:bg-white/20 px-2 py-1 rounded-lg shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <IoRefreshOutline className="text-sm" aria-hidden="true" />
                      Retry
                    </button>
                  )}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend();
              }}
              className="p-3 border-t border-white/10 bg-white/5"
            >
              <div className="flex items-end gap-2">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Sayed's work..."
                  aria-label="Message input"
                  rows={1}
                  maxLength={MAX_INPUT_LENGTH}
                  disabled={isLoading}
                  dir="auto"
                  className="flex-1 resize-none rounded-xl bg-white/10 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-400 focus:border-primary transition-colors disabled:opacity-60 max-h-28"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:pointer-events-none transition-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                >
                  <IoSend className="text-base" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-gray-400 text-center">
                Enter to send · Shift+Enter for new line
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={isOpen}
        aria-controls="portfolio-chat-dialog"
        className="w-14 h-14 rounded-2xl bg-primary text-white shadow-xl shadow-primary/30 border border-white/15 flex items-center justify-center transition-colors hover:opacity-95 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
      >
        {isOpen ? (
          <IoClose className="text-2xl" aria-hidden="true" />
        ) : (
          <IoChatbubbleEllipsesOutline className="text-2xl" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
