import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { api } from "@/lib/api";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import { CHAT } from "@/constants/testIds";
import { Send, Sparkles, User, Loader2, MessageCircle, ExternalLink } from "lucide-react";

const SUGGESTIONS = [
  "What schemes am I eligible for?",
  "I am a farmer in West Bengal. What benefits can I get?",
  "How do I apply for a scholarship?",
  "What schemes are available for widows?",
  "Which pension schemes are for senior citizens?",
];

export default function Chat() {
  const { lang } = useLang();
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, sending]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || sending) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", content: msg }]);
    setSending(true);
    try {
      const { data } = await api.post("/chat", { message: msg, session_id: sessionId });
      setSessionId(data.session_id);
      setMsgs((m) => [...m, { role: "assistant", content: data.reply, citations: data.citations }]);
    } catch (e) {
      setMsgs((m) => [...m, { role: "assistant", content: "Sorry, I couldn't reach the AI service. Please try again.", citations: [] }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 fade-up">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-2">
        <div>
          <div className="text-xs tracking-[0.2em] uppercase font-bold text-terracotta mb-2">SahayakAI</div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            {t(lang, "ask_ai")}
            <Sparkles className="w-6 h-6 text-terracotta" />
          </h1>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 h-[540px] overflow-y-auto scrollbar-thin flex flex-col gap-4">
          {msgs.length === 0 && (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-7 h-7 text-terracotta" />
              </div>
              <div className="text-lg font-semibold text-gray-900 mb-1">How can I help you today?</div>
              <p className="text-sm text-gray-500 mb-6">Ask me anything about Indian government schemes.</p>
              <div className="flex flex-col sm:flex-wrap sm:flex-row justify-center gap-2 max-w-2xl mx-auto">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    data-testid={CHAT.suggestion(i)}
                    onClick={() => send(s)}
                    className="text-xs sm:text-sm text-left px-3 py-2 rounded-xl bg-gray-50 hover:bg-orange-50 hover:text-terracotta transition-colors border border-gray-100"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} data-testid={CHAT.message("user", i)} className="flex justify-end gap-2">
                <div className="max-w-[80%] bg-terracotta text-white rounded-2xl rounded-br-md px-4 py-3 shadow-sm">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            ) : (
              <div key={i} data-testid={CHAT.message("assistant", i)} className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-terracotta flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="max-w-[85%] flex-1">
                  <div className="bg-gray-50 rounded-2xl rounded-tl-md px-4 py-3 text-sm text-gray-800 leading-relaxed">
                    <ReactMarkdown
                      components={{
                        p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
                        ul: ({ node, ...props }) => <ul className="list-disc pl-5 mb-2 space-y-1" {...props} />,
                        ol: ({ node, ...props }) => <ol className="list-decimal pl-5 mb-2 space-y-1" {...props} />,
                        li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
                        strong: ({ node, ...props }) => <strong className="font-semibold text-gray-900" {...props} />,
                        h1: ({ node, ...props }) => <h3 className="font-semibold text-gray-900 mt-2 mb-1" {...props} />,
                        h2: ({ node, ...props }) => <h3 className="font-semibold text-gray-900 mt-2 mb-1" {...props} />,
                        h3: ({ node, ...props }) => <h3 className="font-semibold text-gray-900 mt-2 mb-1" {...props} />,
                        a: ({ node, ...props }) => <a {...props} target="_blank" rel="noreferrer" className="text-terracotta font-medium underline underline-offset-2" />,
                        code: ({ node, ...props }) => <code className="bg-white border border-gray-200 rounded px-1 py-0.5 text-xs" {...props} />,
                      }}
                    >
                      {m.content}
                    </ReactMarkdown>
                  </div>
                  {m.citations && m.citations.length > 0 && (
                    <div className="mt-2">
                      <div className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-500 mb-2">{t(lang, "citations")}</div>
                      <div className="flex flex-wrap gap-2">
                        {m.citations.map((c) => (
                          <Link
                            key={c.id}
                            to={`/schemes/${c.id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-indigo-deep hover:border-terracotta hover:text-terracotta transition-colors"
                          >
                            {c.name}
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          )}

          {sending && (
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-terracotta flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-50 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-gray-100 p-3 sm:p-4 bg-white">
          <div className="flex items-end gap-2">
            <textarea
              data-testid={CHAT.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder={t(lang, "ask_placeholder")}
              rows={1}
              className="flex-1 resize-none px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta outline-none text-sm max-h-32"
            />
            <button
              data-testid={CHAT.sendBtn}
              onClick={() => send()}
              disabled={!input.trim() || sending}
              className="px-4 py-3 bg-terracotta text-white rounded-xl bg-terracotta-hover disabled:opacity-40 disabled:cursor-not-allowed shadow-sm active:scale-95 transition-all"
            >
              {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
