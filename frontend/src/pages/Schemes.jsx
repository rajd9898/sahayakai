import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import SchemeCard from "@/components/SchemeCard";
import { SCHEMES } from "@/constants/testIds";
import { useAuth } from "@/context/AuthContext";
import { Search, Loader2 } from "lucide-react";

export default function Schemes() {
  const { lang } = useLang();
  const { user } = useAuth();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [cats, setCats] = useState([]);
  const [items, setItems] = useState([]);
  const [saved, setSaved] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/schemes/categories").then((r) => setCats(r.data));
    if (user) {
      api.get("/dashboard").then((r) => setSaved(new Set((r.data.saved || []).map((s) => s.id)))).catch(() => {});
    }
  }, [user]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (q) params.q = q;
    if (cat) params.category = cat;
    api.get("/schemes", { params }).then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, [q, cat]);

  const onSave = async (id, s) => {
    if (!user) return;
    if (s) await api.post(`/schemes/${id}/save`);
    else await api.delete(`/schemes/${id}/save`);
    setSaved((prev) => {
      const n = new Set(prev);
      s ? n.add(id) : n.delete(id);
      return n;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fade-up">
      <div className="mb-8">
        <div className="text-xs tracking-[0.2em] uppercase font-bold text-terracotta mb-2">Explore</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-2">{t(lang, "schemes")}</h1>
        <p className="text-gray-600">Browse and filter every scheme in our knowledge base.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            data-testid={SCHEMES.searchInput}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t(lang, "search_placeholder")}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta outline-none"
          />
        </div>
        <select
          data-testid={SCHEMES.categorySelect}
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-terracotta/40 outline-none sm:w-64"
        >
          <option value="all">{t(lang, "scheme_categories")}</option>
          {cats.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-500 flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No schemes found. Try a different search.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((s, i) => (
            <div key={s.id} className={`fade-up stagger-${(i % 5) + 1}`}>
              <SchemeCard scheme={s} saved={saved.has(s.id)} onSave={user ? onSave : null} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
