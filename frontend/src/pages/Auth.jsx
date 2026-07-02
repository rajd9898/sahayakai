import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import { AUTH } from "@/constants/testIds";
import { Sparkles, AlertCircle, Loader2 } from "lucide-react";

export default function Auth({ mode }) {
  const isLogin = mode === "login";
  const { login, signup } = useAuth();
  const { lang } = useLang();
  const nav = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const user = isLogin
        ? await login(form.email, form.password)
        : await signup(form.name, form.email, form.password);
      const to = loc.state?.from || (user.onboarded ? "/dashboard" : "/onboard");
      nav(to);
    } catch (e) {
      setErr(e?.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] gradient-hero flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl shadow-orange-100/40 border border-gray-100 p-8 fade-up">
          <div className="w-12 h-12 rounded-2xl bg-terracotta flex items-center justify-center mb-6">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-gray-600 mb-8">
            {isLogin ? "Sign in to access your benefits dashboard." : "Start discovering schemes made for you."}
          </p>

          <form onSubmit={submit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="text-xs tracking-[0.15em] uppercase font-bold text-gray-500 mb-1.5 block">{t(lang, "name")}</label>
                <input
                  data-testid={AUTH.nameInput}
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta outline-none transition-all"
                  placeholder="Ravi Kumar"
                />
              </div>
            )}
            <div>
              <label className="text-xs tracking-[0.15em] uppercase font-bold text-gray-500 mb-1.5 block">{t(lang, "email")}</label>
              <input
                data-testid={AUTH.emailInput}
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta outline-none transition-all"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-xs tracking-[0.15em] uppercase font-bold text-gray-500 mb-1.5 block">{t(lang, "password")}</label>
              <input
                data-testid={AUTH.passwordInput}
                required
                minLength={6}
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            {err && (
              <div className="flex items-start gap-2 p-3 bg-rose-50 text-rose-700 rounded-lg text-sm">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> {err}
              </div>
            )}

            <button
              data-testid={AUTH.submitBtn}
              disabled={loading}
              type="submit"
              className="w-full py-3.5 bg-terracotta text-white font-semibold rounded-xl bg-terracotta-hover shadow-sm active:scale-95 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {isLogin ? t(lang, "login") : t(lang, "signup")}
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-gray-600">
            {isLogin ? t(lang, "no_account") : t(lang, "have_account")}{" "}
            <Link
              data-testid={AUTH.toggleMode}
              to={isLogin ? "/signup" : "/login"}
              className="text-terracotta font-semibold hover:underline"
            >
              {isLogin ? t(lang, "signup") : t(lang, "login")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
