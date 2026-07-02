import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import SchemeCard from "@/components/SchemeCard";
import { DASH } from "@/constants/testIds";
import { Sparkles, MessageCircle, ArrowRight, TrendingUp, Bookmark, Eye, Award, Loader2 } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const { lang } = useLang();
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get("/dashboard");
    setData(data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (user && !user.onboarded) nav("/onboard");
  }, [user, nav]);

  const onSave = async (id, save) => {
    if (save) await api.post(`/schemes/${id}/save`);
    else await api.delete(`/schemes/${id}/save`);
    load();
  };

  if (loading || !data) {
    return <div className="max-w-7xl mx-auto p-10 text-center text-gray-500 flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading dashboard…</div>;
  }

  const savedIds = new Set((data.saved || []).map((s) => s.id));
  const first = (user?.name || "").split(" ")[0] || "";

  return (
    <div data-testid={DASH.wrapper} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Greeting + CTA */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-8 fade-up">
        <div>
          <div className="text-xs tracking-[0.2em] uppercase font-bold text-terracotta mb-2">{t(lang, "welcome_back")}</div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            Namaste, {first || "Friend"} 🙏
          </h1>
          <p className="text-gray-600 mt-2 max-w-xl">Here's what's happening with your benefits today.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            data-testid={DASH.goToChat}
            to="/chat"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-terracotta text-white text-sm font-semibold rounded-xl bg-terracotta-hover active:scale-95 transition-all"
          >
            <MessageCircle className="w-4 h-4" /> {t(lang, "ask_ai")}
          </Link>
          <Link
            data-testid={DASH.goToSchemes}
            to="/schemes"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-indigo-deep text-sm font-semibold rounded-xl border border-gray-200 hover:bg-gray-50"
          >
            {t(lang, "schemes")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Stats bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <StatCard testid={DASH.statEligible} icon={Award} color="bg-orange-50 text-terracotta" label={t(lang, "eligible_schemes")} value={data.stats.eligible_count} sub="Personalised matches" />
        <StatCard testid={DASH.statSaved} icon={Bookmark} color="bg-blue-50 text-indigo-deep" label={t(lang, "saved_schemes")} value={data.stats.saved_count} sub="For quick access" />
        <StatCard testid={DASH.statTotal} icon={TrendingUp} color="bg-emerald-50 text-emerald-700" label={t(lang, "total_schemes")} value={data.stats.total_schemes} sub="In our knowledge base" />
      </div>

      {/* Eligible */}
      <section className="mb-12">
        <div className="flex items-end justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-terracotta" /> {t(lang, "eligible_schemes")}
          </h2>
          <Link to="/schemes" className="text-sm font-semibold text-indigo-deep hover:text-terracotta inline-flex items-center gap-1">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {data.eligible.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-500">
            No matches yet. Try updating your profile.
          </div>
        ) : (
          <div data-testid={DASH.eligibleList} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.eligible.map((s, i) => (
              <div key={s.id} className={`fade-up stagger-${(i % 5) + 1}`}>
                <SchemeCard scheme={s} saved={savedIds.has(s.id)} onSave={onSave} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-5 flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-indigo-deep" /> {t(lang, "saved_schemes")}
        </h2>
        {data.saved.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-500">{t(lang, "no_saved")}</div>
        ) : (
          <div data-testid={DASH.savedList} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.saved.map((s) => (
              <SchemeCard key={s.id} scheme={s} saved onSave={onSave} />
            ))}
          </div>
        )}
      </section>

      {/* Recently viewed */}
      <section>
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-5 flex items-center gap-2">
          <Eye className="w-5 h-5 text-gray-500" /> {t(lang, "recently_viewed")}
        </h2>
        {data.recently_viewed.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-500">{t(lang, "no_viewed")}</div>
        ) : (
          <div data-testid={DASH.viewedList} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.recently_viewed.map((s) => (
              <SchemeCard key={s.id} scheme={s} saved={savedIds.has(s.id)} onSave={onSave} compact />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ icon: Icon, color, label, value, sub, testid }) {
  return (
    <div data-testid={testid} className="bg-white rounded-2xl border border-gray-100 p-6 card-lift">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="text-4xl font-bold tracking-tight text-gray-900 mb-1">{value}</div>
      <div className="text-sm font-semibold text-gray-700">{label}</div>
      <div className="text-xs text-gray-500 mt-1">{sub}</div>
    </div>
  );
}
