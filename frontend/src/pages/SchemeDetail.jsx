import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import { SCHEMES } from "@/constants/testIds";
import { ExternalLink, FileText, ListChecks, Clock, CheckCircle2, AlertCircle, ArrowLeft, Bookmark, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function SchemeDetail() {
  const { id } = useParams();
  const { lang } = useLang();
  const { user } = useAuth();
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/schemes/${id}`).then((r) => setScheme(r.data)).finally(() => setLoading(false));
    if (user) {
      api.get("/dashboard").then((r) => {
        const savedIds = new Set((r.data.saved || []).map((s) => s.id));
        setSaved(savedIds.has(id));
      }).catch(() => {});
    }
  }, [id, user]);

  const toggleSave = async () => {
    if (saved) await api.delete(`/schemes/${id}/save`);
    else await api.post(`/schemes/${id}/save`);
    setSaved(!saved);
  };

  if (loading) return <div className="max-w-7xl mx-auto p-10 text-center text-gray-500 flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</div>;
  if (!scheme) return <div className="max-w-7xl mx-auto p-10 text-center text-gray-500">Scheme not found.</div>;

  const el = scheme.eligibility || { eligible: false, matched: [], missing: [] };
  const display = lang === "hi" && scheme.name_hi ? scheme.name_hi : scheme.name;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-up">
      <Link to="/schemes" className="inline-flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-terracotta mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to schemes
      </Link>

      {/* Header */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded-md bg-orange-50 text-terracotta border border-orange-100">
                {scheme.category}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded-md bg-blue-50 text-indigo-deep border border-blue-100">
                {scheme.level}{scheme.state ? ` · ${scheme.state}` : ""}
              </span>
              {el.eligible ? (
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> You may be eligible
                </span>
              ) : null}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-3">{display}</h1>
            <p className="text-gray-600 leading-relaxed">{scheme.short_description}</p>
          </div>
          {user && (
            <button
              onClick={toggleSave}
              data-testid={SCHEMES.saveBtn(id)}
              className={`p-3 rounded-xl transition-all ${saved ? "bg-terracotta text-white" : "bg-gray-50 text-gray-500 hover:bg-gray-100"}`}
            >
              <Bookmark className="w-5 h-5" fill={saved ? "currentColor" : "none"} />
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={scheme.official_link}
            target="_blank"
            rel="noreferrer"
            data-testid={SCHEMES.officialLink}
            className="inline-flex items-center gap-2 px-5 py-3 bg-terracotta text-white font-semibold rounded-xl bg-terracotta-hover shadow-sm active:scale-95 transition-all"
          >
            {t(lang, "apply_now")} <ExternalLink className="w-4 h-4" />
          </a>
          {scheme.processing_time && (
            <div className="inline-flex items-center gap-2 px-4 py-3 bg-gray-50 text-gray-700 rounded-xl text-sm">
              <Clock className="w-4 h-4" /> {t(lang, "processing_time")}: {scheme.processing_time}
            </div>
          )}
        </div>
      </div>

      {/* Personalised eligibility */}
      {user && (el.matched?.length > 0 || el.missing?.length > 0) && (
        <div className={`rounded-3xl p-6 sm:p-8 mb-6 border ${el.eligible ? "bg-emerald-50/60 border-emerald-100" : "bg-amber-50/50 border-amber-100"}`}>
          <div className="text-xs tracking-[0.2em] uppercase font-bold text-gray-600 mb-3">{t(lang, "eligibility")} — Personalised</div>
          <div className="grid sm:grid-cols-2 gap-6">
            {el.matched?.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-emerald-700 font-semibold mb-3"><CheckCircle2 className="w-4 h-4" /> {t(lang, "matched")}</div>
                <ul className="space-y-2">
                  {el.matched.map((m, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" /> {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {el.missing?.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-amber-700 font-semibold mb-3"><AlertCircle className="w-4 h-4" /> {t(lang, "missing")}</div>
                <ul className="space-y-2">
                  {el.missing.map((m, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" /> {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Benefits */}
        <Section title={t(lang, "benefits")} icon={ListChecks} tone="orange">
          <ul className="space-y-3">
            {scheme.benefits.map((b, i) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-orange-100 text-terracotta text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </Section>

        {/* Eligibility */}
        <Section title={t(lang, "eligibility")} icon={CheckCircle2} tone="blue">
          <ul className="space-y-3">
            {scheme.eligibility_text.map((e, i) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-deep mt-2 shrink-0" /> {e}
              </li>
            ))}
          </ul>
        </Section>

        {/* Documents */}
        <Section title={t(lang, "documents_needed")} icon={FileText} tone="purple">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {scheme.documents.map((d, i) => (
              <li key={i} className="text-sm text-gray-700 flex items-start gap-2 bg-purple-50/50 rounded-lg px-3 py-2">
                <FileText className="w-3.5 h-3.5 text-purple-600 mt-0.5 shrink-0" /> {d}
              </li>
            ))}
          </ul>
        </Section>

        {/* Application steps */}
        <Section title={t(lang, "application_steps")} icon={ListChecks} tone="emerald">
          <ol className="space-y-3">
            {scheme.application_steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <span className="text-sm text-gray-700 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, tone, children }) {
  const tones = {
    orange: "bg-orange-50 text-terracotta",
    blue: "bg-blue-50 text-indigo-deep",
    purple: "bg-purple-50 text-purple-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${tones[tone] || tones.orange}`}>
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );
}
