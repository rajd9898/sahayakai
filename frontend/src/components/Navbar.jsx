import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { t, LANGS } from "@/lib/i18n";
import { NAV } from "@/constants/testIds";
import { Sparkles, Menu, X, LogOut, Globe } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, setLang } = useLang();
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const linkCls = (path) => {
    const active = loc.pathname === path;
    return `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
      active ? "text-terracotta bg-orange-50" : "text-gray-700 hover:text-terracotta hover:bg-gray-50"
    }`;
  };

  return (
    <header className="glass sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" data-testid={NAV.logo} className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-terracotta flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-lg tracking-tight text-gray-900">SahayakAI</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 -mt-1 hidden sm:block">for Bharat</div>
            </div>
          </Link>

          {user && (
            <nav className="hidden md:flex items-center gap-1">
              <Link to="/dashboard" data-testid={NAV.dashboard} className={linkCls("/dashboard")}>{t(lang, "dashboard")}</Link>
              <Link to="/schemes" data-testid={NAV.schemes} className={linkCls("/schemes")}>{t(lang, "schemes")}</Link>
              <Link to="/chat" data-testid={NAV.chat} className={linkCls("/chat")}>{t(lang, "chat")}</Link>
              {user.role === "admin" && (
                <Link to="/admin" data-testid={NAV.admin} className={linkCls("/admin")}>{t(lang, "admin")}</Link>
              )}
            </nav>
          )}

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                data-testid={NAV.langSwitcher}
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{LANGS.find((l) => l.code === lang)?.label || "EN"}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      data-testid={`lang-option-${l.code}`}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${lang === l.code ? "text-terracotta font-semibold" : "text-gray-700"}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <button
                data-testid={NAV.logout}
                onClick={() => { logout(); nav("/"); }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                <LogOut className="w-4 h-4" /> {t(lang, "logout")}
              </button>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link data-testid={NAV.login} to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-terracotta">{t(lang, "login")}</Link>
                <Link data-testid={NAV.signup} to="/signup" className="px-4 py-2 text-sm font-semibold bg-terracotta text-white rounded-xl bg-terracotta-hover shadow-sm active:scale-95 transition-transform">
                  {t(lang, "signup")}
                </Link>
              </div>
            )}

            <button data-testid={NAV.mobileToggle} onClick={() => setOpen((v) => !v)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-1">
            {user ? (
              <>
                <Link onClick={() => setOpen(false)} to="/dashboard" className={linkCls("/dashboard") + " block"}>{t(lang, "dashboard")}</Link>
                <Link onClick={() => setOpen(false)} to="/schemes" className={linkCls("/schemes") + " block"}>{t(lang, "schemes")}</Link>
                <Link onClick={() => setOpen(false)} to="/chat" className={linkCls("/chat") + " block"}>{t(lang, "chat")}</Link>
                {user.role === "admin" && <Link onClick={() => setOpen(false)} to="/admin" className={linkCls("/admin") + " block"}>{t(lang, "admin")}</Link>}
                <button onClick={() => { logout(); nav("/"); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
                  {t(lang, "logout")}
                </button>
              </>
            ) : (
              <>
                <Link onClick={() => setOpen(false)} to="/login" className="block px-3 py-2 text-sm text-gray-700">{t(lang, "login")}</Link>
                <Link onClick={() => setOpen(false)} to="/signup" className="block px-3 py-2 text-sm font-semibold text-terracotta">{t(lang, "signup")}</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
