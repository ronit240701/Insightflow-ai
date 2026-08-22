"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Send,
  X,
  Bot,
  User,
  ExternalLink,
  MessageSquare,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

interface Citation {
  title: string;
  source: string;
  ref: string;
}

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  citations?: Citation[];
  suggestedFollowUps?: string[];
  timestamp: string;
}

interface AskInsightFlowDrawerProps {
  investigationId: string;
  kpiName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function AskInsightFlowDrawer({
  investigationId,
  kpiName,
  isOpen,
  onClose,
}: AskInsightFlowDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "assistant",
      text: `Hello! I am your InsightFlow AI investigation copilot. I have analyzed all structured telemetry, CI/CD deploy logs, Zendesk support tickets, and CRM records for the **${kpiName}** anomaly. Ask me any question below to explore the evidence.`,
      suggestedFollowUps: [
        "Why did revenue drop?",
        "What region contributed most?",
        "What evidence supports the leading hypothesis?",
        "What should we do next?",
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setLoading(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: textToSend,
          investigationId,
        }),
      });
      const data = await res.json();

      if (data.success && data.data) {
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: "assistant",
          text: data.data.answer,
          citations: data.data.citations,
          suggestedFollowUps: data.data.suggestedFollowUps,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl transition-all">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-900 px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-xs font-bold">Ask InsightFlow AI</h3>
            <p className="text-[10px] text-slate-400">Context-aware evidence assistant</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${
              msg.sender === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                msg.sender === "user"
                  ? "bg-slate-900 text-white"
                  : "bg-blue-600 text-white"
              }`}
            >
              {msg.sender === "user" ? "H" : <Bot className="h-3.5 w-3.5" />}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs ${
                msg.sender === "user"
                  ? "bg-slate-900 text-white rounded-tr-none"
                  : "bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/60"
              }`}
            >
              <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>

              {/* Citations */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-2 text-[10px]">
                  <div className="font-bold text-slate-500 uppercase tracking-wider">
                    Evidence Citations:
                  </div>
                  {msg.citations.map((c, i) => (
                    <div
                      key={i}
                      className="rounded bg-white border border-slate-200 p-1.5 text-slate-700 shadow-2xs"
                    >
                      <div className="font-bold text-blue-700">[{c.source}] {c.title}</div>
                      <div className="text-slate-500 mt-0.5">{c.ref}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Suggested Follow-ups */}
              {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                <div className="mt-3 space-y-1 border-t border-slate-200 pt-2">
                  <div className="text-[10px] font-semibold text-slate-500">
                    Suggested Queries:
                  </div>
                  <div className="flex flex-col gap-1">
                    {msg.suggestedFollowUps.map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(prompt)}
                        className="flex items-center justify-between rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-left text-[11px] font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700 shadow-2xs"
                      >
                        <span>{prompt}</span>
                        <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-1 text-right text-[9px] text-slate-400">
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-400 animate-pulse pl-10">
            <Bot className="h-4 w-4 text-blue-600" />
            <span>Consulting warehouse & release telemetry...</span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="border-t border-slate-100 bg-slate-50 p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about evidence, region, checkout release..."
            className="h-10 flex-1 rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || loading}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 disabled:bg-slate-300"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
