"use client";

import { useState, useRef, useEffect, useCallback } from "react";

type Message = { role: "user" | "assistant"; content: string };

const PRODUCT_NAME = process.env.NEXT_PUBLIC_PRODUCT_NAME ?? "UBOT";
const FETCH_TIMEOUT_MS = 60000;

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setIsDark(false);
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      setIsDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme ? "dark" : "light");
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendToApi = useCallback(async (messageList: Message[]) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messageList.map((m) => ({ role: m.role, content: m.content })),
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      const raw = await res.text();
      let data: { message?: string; error?: string };
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        throw new Error(
          res.ok ? "Invalid response from server." : `Server error (${res.status}).`
        );
      }
      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      const reply = (data.message ?? "").trim();
      return reply || "I couldn't generate a response. Please try again.";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        throw new Error("Request timed out. Please try again.");
      }
      throw err;
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading || loadingRef.current) return;

    loadingRef.current = true;
    setInput("");
    setError(null);
    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const reply = await sendToApi(newMessages);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not send. Check your connection and OPENROUTER_API_KEY in .env.local."
      );
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }

  async function handleRetry() {
    if (messages.length === 0 || loading || loadingRef.current) return;
    setError(null);
    setLoading(true);
    loadingRef.current = true;
    try {
      const reply = await sendToApi(messages);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not send. Check your connection and OPENROUTER_API_KEY in .env.local."
      );
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }

  return (
    <div className="chat-page">
      <header className="chat-hero">
        <div className="chat-hero-top">
          <div className="chat-hero-badge">
            <span className="chat-hero-badge-dot" aria-hidden />
            Live support
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>
        <h1>How can we help?</h1>
        <p>
          Get instant answers about products, orders, pricing, and more. UBOT is
          here 24/7.
        </p>
      </header>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="message assistant">
            <div className="message-avatar">UBOT</div>
            <div className="message-bubble">
              Hi there! I&apos;m UBOT, here to help with questions about our products,
              pricing, orders, delivery, or contact details. What would you like
              to know?
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role}`}>
            <div className="message-avatar">
              {m.role === "user" ? "You" : "UBOT"}
            </div>
            <div className="message-bubble">
              {m.role === "assistant" ? (
                <span className="message-text-pre">{m.content}</span>
              ) : (
                m.content
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="message assistant loading">
            <div className="message-avatar">UBOT</div>
            <div className="message-bubble">
              <span className="typing-dots" aria-label="Thinking">
                <span />
                <span />
                <span />
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="chat-handoff">
        <a href="#human" className="chat-handoff-link">
          Need a human? Request a callback
        </a>
      </div>

      {error && (
        <div className="error-banner" role="alert" aria-live="polite">
          <span className="error-banner-text">
            {error.length > 200 ? `${error.slice(0, 200)}…` : error}
          </span>
          <button
            type="button"
            className="error-retry"
            onClick={handleRetry}
            aria-label="Retry sending"
          >
            Retry
          </button>
        </div>
      )}

      <div id="human" className="chat-form-wrap">
        <form
          id="chat-form"
          className="chat-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <textarea
            id="chat-input"
            className="chat-input"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            rows={1}
            disabled={loading}
            aria-label="Message"
            autoComplete="off"
          />
          <button
            type="submit"
            className="chat-send"
            disabled={loading}
            aria-label="Send message"
            tabIndex={0}
          >
            Send
          </button>
        </form>
      </div>

      <footer className="chat-footer">
        <span>
          Powered by <strong>UBOT</strong> · AI customer support
        </span>
      </footer>
    </div>
  );
}
