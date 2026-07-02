import React, { createContext, useContext, useEffect, useState } from "react";

const LangCtx = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem("sahayak_lang") || "en");

  useEffect(() => {
    localStorage.setItem("sahayak_lang", lang);
  }, [lang]);

  const setLang = (l) => setLangState(l);
  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
