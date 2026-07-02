import React from "react";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-gray-100 bg-white/60 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-600">
          <div>© 2026 SahayakAI · Built for Bharat 🇮🇳</div>
          <div className="flex gap-6">
            <a className="hover:text-terracotta transition-colors" href="https://www.india.gov.in" target="_blank" rel="noreferrer">India.gov.in</a>
            <a className="hover:text-terracotta transition-colors" href="https://www.mygov.in" target="_blank" rel="noreferrer">MyGov</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
