"use client";

import { useI18n } from "@/components/providers/I18nProvider";
import { Languages } from "lucide-react";
import { useEffect, useState } from "react";

export function HeaderLangToggle() {
  const { lang, setLang, t } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setLang(lang === "id" ? "en" : "id")}
      className="flex items-center gap-2 p-2 rounded-full text-text-muted hover:text-foreground hover:bg-surface transition-colors"
      title={t(lang === "id" ? "lang.en" : "lang.id")}
    >
      <Languages size={18} />
      <span className="text-xs font-bold uppercase">{lang}</span>
    </button>
  );
}
