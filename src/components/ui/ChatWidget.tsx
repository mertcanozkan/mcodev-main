"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

const WEBHOOK_URL = process.env.NEXT_PUBLIC_CHATBOT_WEBHOOK_URL ?? "";

interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
}

const BotIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="3" stroke="white" strokeWidth="1.8" />
    <line x1="12" y1="2" x2="12" y2="5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="13" cy="2" r="1.2" fill="white" />
    <circle cx="9" cy="10.5" r="1.5" fill="white" />
    <circle cx="15" cy="10.5" r="1.5" fill="white" />
    <path d="M8.5 14.5c0 0 1.5 2 3.5 2s3.5-2 3.5-2" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="0.5" y1="10" x2="3" y2="10" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="21" y1="10" x2="23.5" y2="10" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const UserIcon = () => (
  <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

let msgIdCounter = 0;
const nextId = () => ++msgIdCounter;

export default function ChatWidget() {
  const [isOpen,     setIsOpen]     = useState(false);
  const [messages,   setMessages]   = useState<Message[]>([
    { id: nextId(), sender: "bot", text: "Hello! 👋 Welcome to MCODev. How can I help you today?" },
  ]);
  const [input,      setInput]      = useState("");
  const [isSending,  setIsSending]  = useState(false);
  const [isTyping,   setIsTyping]   = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef    = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textareaRef.current?.focus(), 350);
    }
  }, [isOpen]);

  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 100) + "px";
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isSending) return;

    setMessages((prev) => [...prev, { id: nextId(), sender: "user", text }]);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setIsSending(true);
    setIsTyping(true);

    try {
      const res = await fetch(WEBHOOK_URL, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error(`Server responded with ${res.status}`);

      const data = await res.json();
      const reply =
        typeof data === "string"
          ? data
          : data.reply ?? data.message ?? data.response ?? data.output ?? data.text ?? JSON.stringify(data);

      setMessages((prev) => [...prev, { id: nextId(), sender: "bot", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: nextId(), sender: "bot", text: "Sorry, something went wrong. Please try again in a moment." },
      ]);
    } finally {
      setIsTyping(false);
      setIsSending(false);
      setTimeout(() => textareaRef.current?.focus(), 0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* ── Chat window ──────────────────────────────────────────── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="MCODev chat assistant"
        aria-hidden={!isOpen}
        className={cn(
          "fixed bottom-28 right-7 z-[9999] flex flex-col overflow-hidden",
          "w-[400px] max-w-[calc(100vw-24px)]",
          "rounded-[18px] border border-surface-400/30",
          "bg-white shadow-[0_25px_60px_rgba(15,23,41,0.35),0_8px_20px_rgba(15,23,41,0.15)]",
          "transition-all duration-[350ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none",
          // Mobile: full screen
          "max-h-[calc(100dvh-140px)] sm:h-[600px]"
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3.5 px-5 py-4 bg-[#0f1729] shrink-0">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-400 shrink-0">
            <BotIcon size={22} />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[1rem] font-semibold text-white leading-tight">MCODev Assistant</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-[7px] h-[7px] rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" aria-hidden="true" />
              <span className="text-[0.78rem] text-slate-400">Online · Ready to help</span>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
            className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto flex flex-col gap-3.5 p-5 bg-white"
          style={{ scrollbarWidth: "thin", scrollbarColor: "#cbd5e1 transparent" }}
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex gap-2.5 max-w-[88%] cb-msg-in",
                msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"
              )}
            >
              {/* Avatar */}
              <div
                className={cn(
                  "w-[30px] h-[30px] rounded-[10px] flex items-center justify-center shrink-0 mt-0.5",
                  msg.sender === "bot"
                    ? "bg-gradient-to-br from-brand-500 to-indigo-400"
                    : "bg-slate-700"
                )}
                aria-hidden="true"
              >
                {msg.sender === "bot" ? <BotIcon /> : <UserIcon />}
              </div>
              {/* Bubble */}
              <div
                className={cn(
                  "px-4 py-3 rounded-2xl text-[0.9rem] leading-relaxed break-words",
                  msg.sender === "bot"
                    ? "bg-[#f0f4ff] border border-[#dbeafe] rounded-bl-md text-slate-800"
                    : "bg-brand-500 text-white rounded-br-md"
                )}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2.5 max-w-[88%] self-start cb-msg-in">
              <div className="w-[30px] h-[30px] rounded-[10px] bg-gradient-to-br from-brand-500 to-indigo-400 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                <BotIcon />
              </div>
              <div className="px-4 py-3.5 rounded-2xl rounded-bl-md bg-[#f0f4ff] border border-[#dbeafe]">
                <div className="cb-bounce flex gap-[5px] items-center h-4" aria-label="Typing…">
                  <span className="w-[7px] h-[7px] rounded-full bg-slate-400 inline-block" />
                  <span className="w-[7px] h-[7px] rounded-full bg-slate-400 inline-block" />
                  <span className="w-[7px] h-[7px] rounded-full bg-slate-400 inline-block" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex gap-2.5 items-end p-3.5 border-t border-slate-200 bg-white shrink-0">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => { setInput(e.target.value); resizeTextarea(); }}
            onKeyDown={handleKeyDown}
            placeholder="Type your message…"
            rows={1}
            aria-label="Chat message input"
            suppressHydrationWarning
            className={cn(
              "flex-1 resize-none rounded-[14px] border-[1.5px] border-slate-200 bg-slate-50",
              "px-4 py-[11px] text-[0.88rem] text-slate-800 placeholder:text-slate-400",
              "outline-none leading-relaxed max-h-[100px]",
              "focus:border-brand-500 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]",
              "transition-[border-color,box-shadow] duration-200"
            )}
            style={{ fontFamily: "inherit" }}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isSending}
            aria-label="Send message"
            className={cn(
              "w-[42px] h-[42px] rounded-[12px] border-none bg-brand-500 text-white",
              "flex items-center justify-center shrink-0 cursor-pointer",
              "hover:bg-brand-600 active:scale-[0.92]",
              "disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100",
              "transition-all duration-150"
            )}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center py-2 text-[0.7rem] text-slate-400 bg-slate-50 border-t border-slate-100 shrink-0">
          Powered by MCODev Assistant
        </div>
      </div>

      {/* ── Trigger button ───────────────────────────────────────── */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        className={cn(
          "fixed bottom-7 right-7 z-[9998] w-16 h-16 rounded-full border-none",
          "bg-brand-500 text-white cursor-pointer",
          "flex items-center justify-center",
          "shadow-[0_8px_30px_rgba(99,102,241,0.5),0_2px_8px_rgba(0,0,0,0.1)]",
          "hover:bg-brand-600 hover:scale-105",
          "active:scale-95",
          "transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          // Mobile
          "sm:w-16 sm:h-16 w-14 h-14 sm:bottom-7 sm:right-7 bottom-5 right-5"
        )}
      >
        {/* Pulse ring — hidden when open */}
        {!isOpen && (
          <span
            aria-hidden="true"
            className="cb-pulse-ring absolute inset-[-4px] rounded-full border-2 border-brand-400 opacity-0"
          />
        )}

        {/* Chat icon */}
        <svg
          className={cn("transition-all duration-300", isOpen ? "opacity-0 scale-50 absolute" : "opacity-100 scale-100")}
          width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>

        {/* Close icon */}
        <svg
          className={cn("transition-all duration-300", isOpen ? "opacity-100 scale-100" : "opacity-0 scale-50 absolute")}
          width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </>
  );
}
