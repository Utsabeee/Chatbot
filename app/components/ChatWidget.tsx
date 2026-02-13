"use client";

import { useState, useRef, useEffect, useCallback } from "react";

type Message = { role: "user" | "assistant"; content: string };

const FETCH_TIMEOUT_MS = 60000;

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    if (isOpen && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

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
    <>
      {/* Floating Button */}
      <button
        className="chat-widget-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "💬"}
        <span className="chat-widget-badge">UBOT</span>
      </button>

      {/* Chat Widget */}
      {isOpen && (
        <div className="chat-widget-container">
          <div className="chat-widget-header">
            <div className="chat-widget-header-content">
              <div className="chat-widget-avatar">UBOT</div>
              <div>
                <div className="chat-widget-title">UBOT Assistant</div>
                <div className="chat-widget-status">Online • Usually replies instantly</div>
              </div>
            </div>
            <button
              className="chat-widget-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="chat-widget-messages">
            {messages.length === 0 && (
              <div className="chat-widget-message assistant">
                <div className="chat-widget-message-avatar">UBOT</div>
                <div className="chat-widget-message-bubble">
                  Hi! I&apos;m UBOT. How can I help you today?
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`chat-widget-message ${m.role}`}>
                <div className="chat-widget-message-avatar">
                  {m.role === "user" ? "You" : "UBOT"}
                </div>
                <div className="chat-widget-message-bubble">
                  {m.role === "assistant" ? (
                    <span className="message-text-pre">{m.content}</span>
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="chat-widget-message assistant loading">
                <div className="chat-widget-message-avatar">UBOT</div>
                <div className="chat-widget-message-bubble">
                  <span className="typing-dots" aria-label="Thinking">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </div>
            )}
            {error && (
              <div className="chat-widget-error">
                {error.length > 150 ? `${error.slice(0, 150)}…` : error}
                <button type="button" className="chat-widget-retry" onClick={handleRetry}>
                  Retry
                </button>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form className="chat-widget-form" onSubmit={handleSubmit}>
            <textarea
              className="chat-widget-input"
              placeholder="Type your message..."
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
            />
            <button
              type="submit"
              className="chat-widget-send"
              disabled={loading || !input.trim()}
              aria-label="Send"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}
