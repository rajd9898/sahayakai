import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import { LANDING } from "@/constants/testIds";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles, Languages, FileCheck2, IndianRupee } from "lucide-react";

const HERO_IMG = "https://images.pexels.com/photos/34967359/pexels-photo-34967359.jpeg";
const FAMILY_IMG = "https://images.pexels.com/photos/14124346/pexels-photo-14124346.jpeg";

export default function Landing() {
  const { user } = useAuth();
  const { lang } = useLang();
  const nav = useNavigate();

  const cta = () => nav(user ? (user.onboarded ? "/dashboard" : "/onboard") : "/signup");

  return (
    <div className="fade-up">
      {/* HERO */}
      <section data-testid={LANDING.hero} className="gradient-hero relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur border border-orange-100 mb-6">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
                <span className="text-xs tracking-[0.15em] uppercase font-semibold text-gray-700">Powered by AI · Built for Bharat</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-gray-900 mb-6">
                {t(lang, "hero_title").split(".")[0]}.{" "}
                <span className="text-terracotta">
                  {t(lang, "hero_title").split(".").slice(1).join(".") || ""}
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl mb-10">
                {t(lang, "hero_sub")}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  data-testid={LANDING.getStarted}
                  onClick={cta}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 bg-terracotta text-white font-semibold rounded-xl bg-terracotta-hover shadow-lg shadow-orange-100 active:scale-95 transition-all"
                >
                  {t(lang, "get_started")}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link
                  data-testid={LANDING.viewSchemes}
                  to="/schemes"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-indigo-deep font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 active:scale-95 transition-all"
                >
                  {t(lang, "view_schemes")}
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Official sources</div>
                <div className="flex items-center gap-2"><Languages className="w-4 h-4 text-indigo-deep" /> 6 Indian languages</div>
                <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-terracotta" /> Personalised AI</div>
              </div>
            </div>

            <div className="lg:col-span-5 fade-up stagger-2 relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-orange-100/60">
                <img src={HERO_IMG} alt="Farmer using smartphone" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur rounded-2xl p-4 shadow-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-terracotta flex items-center justify-center text-white shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs tracking-[0.15em] uppercase font-bold text-gray-500 mb-0.5">SahayakAI</div>
                      <p className="text-sm text-gray-800 leading-snug">
                        "Aap PM Kisan ke liye eligible hain — ₹6,000/year milega. Application mein 5 minute lagenge."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-3 shadow-lg border border-gray-100 hidden md:block fade-up stagger-3">
                <IndianRupee className="w-4 h-4 text-emerald-600 inline mr-1" />
                <span className="text-xs font-semibold text-gray-700">₹1.2 Cr+ benefits unlocked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="text-xs tracking-[0.2em] uppercase font-bold text-terracotta mb-3">How it works</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-gray-900 mb-4">
              Three steps between you and every benefit you deserve.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "01", icon: FileCheck2, title: "Share your profile", desc: "Age, state, occupation, income. Takes under 2 minutes.", color: "bg-orange-50 text-terracotta" },
              { n: "02", icon: Sparkles, title: "AI finds your schemes", desc: "Our eligibility engine matches you against 100+ Central & State schemes.", color: "bg-blue-50 text-indigo-deep" },
              { n: "03", icon: MessageCircle, title: "Apply with guidance", desc: "Get step-by-step instructions, document lists and official links.", color: "bg-emerald-50 text-emerald-700" },
            ].map((s, i) => (
              <div key={s.n} className={`bg-white border border-gray-100 rounded-2xl p-8 card-lift fade-up stagger-${i + 1}`}>
                <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mb-5`}>
                  <s.icon className="w-6 h-6" />
                </div>
                <div className="text-xs tracking-[0.2em] font-bold text-gray-400 mb-2">{s.n}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-xs tracking-[0.2em] uppercase font-bold text-terracotta mb-3">What we cover</div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Every scheme, one dashboard.</h2>
            </div>
            <Link to="/schemes" className="text-sm font-semibold text-indigo-deep hover:text-terracotta inline-flex items-center gap-1">
              Browse all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Agriculture", count: "PM Kisan +", color: "bg-emerald-500" },
              { name: "Healthcare", count: "Ayushman Bharat +", color: "bg-rose-500" },
              { name: "Education", count: "Scholarships +", color: "bg-blue-500" },
              { name: "Housing", count: "PMAY-G +", color: "bg-amber-500" },
              { name: "Pension", count: "IGNOAPS +", color: "bg-purple-500" },
              { name: "Women & Child", count: "SSY, Kanyashree +", color: "bg-pink-500" },
              { name: "Entrepreneurship", count: "MUDRA, Startup +", color: "bg-orange-500" },
              { name: "Insurance", count: "PMJJBY, PMSBY", color: "bg-sky-500" },
            ].map((c, i) => (
              <div key={c.name} className={`bg-white rounded-2xl p-5 border border-gray-100 card-lift fade-up stagger-${(i % 4) + 1}`}>
                <div className={`w-2 h-8 ${c.color} rounded-full mb-4`} />
                <div className="font-semibold text-gray-900">{c.name}</div>
                <div className="text-xs text-gray-500 mt-1">{c.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-gradient-to-br from-orange-50 via-white to-blue-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <img src={FAMILY_IMG} alt="Indian family" className="w-24 h-24 rounded-full object-cover mx-auto mb-6 shadow-lg ring-4 ring-white" />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            Your rights. Your language. Your SahayakAI.
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
            Join thousands of Indians unlocking government benefits they didn't even know existed.
          </p>
          <button
            onClick={cta}
            className="inline-flex items-center gap-2 px-8 py-4 bg-terracotta text-white font-semibold rounded-xl bg-terracotta-hover shadow-lg shadow-orange-100 active:scale-95 transition-all"
          >
            {t(lang, "get_started")} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
