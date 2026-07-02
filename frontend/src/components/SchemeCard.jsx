import React from "react";
import { Link } from "react-router-dom";
import { Bookmark, ExternalLink, ChevronRight } from "lucide-react";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import { SCHEMES } from "@/constants/testIds";

const CATEGORY_COLORS = {
  Agriculture: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Healthcare: "bg-rose-50 text-rose-700 border-rose-100",
  Education: "bg-blue-50 text-blue-700 border-blue-100",
  Housing: "bg-amber-50 text-amber-700 border-amber-100",
  Pension: "bg-purple-50 text-purple-700 border-purple-100",
  "Women & Child": "bg-pink-50 text-pink-700 border-pink-100",
  Entrepreneurship: "bg-orange-50 text-orange-700 border-orange-100",
  Insurance: "bg-sky-50 text-sky-700 border-sky-100",
};

export default function SchemeCard({ scheme, saved, onSave, compact }) {
  const { lang } = useLang();
  const color = CATEGORY_COLORS[scheme.category] || "bg-gray-50 text-gray-700 border-gray-200";

  const display = lang === "hi" && scheme.name_hi ? scheme.name_hi : scheme.name;

  return (
    <div
      data-testid={SCHEMES.card(scheme.id)}
      className="group bg-white rounded-2xl border border-gray-100 p-6 card-lift flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className={`text-[10px] tracking-[0.15em] uppercase font-bold px-2.5 py-1 rounded-md border ${color}`}>
          {scheme.category}
        </span>
        {scheme.level === "State" && scheme.state && (
          <span className="text-[10px] tracking-wider uppercase font-semibold text-gray-500">
            {scheme.state}
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold text-gray-900 leading-snug mb-1.5 group-hover:text-terracotta transition-colors">
        {display}
      </h3>
      {!compact && (
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-4">{scheme.short_description}</p>
      )}

      <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-50">
        <Link
          to={`/schemes/${scheme.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-deep hover:text-terracotta transition-colors"
        >
          {t(lang, "view_details")} <ChevronRight className="w-4 h-4" />
        </Link>
        {onSave && (
          <button
            data-testid={SCHEMES.saveBtn(scheme.id)}
            onClick={(e) => { e.preventDefault(); onSave(scheme.id, !saved); }}
            className={`p-2 rounded-lg transition-colors ${
              saved ? "bg-terracotta text-white" : "bg-gray-50 text-gray-500 hover:bg-gray-100"
            }`}
            aria-label={saved ? "Unsave" : "Save"}
          >
            <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
          </button>
        )}
      </div>
    </div>
  );
}
