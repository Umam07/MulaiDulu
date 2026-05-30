"use client";

import { useTheme } from "next-themes";
import { useI18n } from "@/components/providers/I18nProvider";
import { Moon, Sun, Languages } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeLangToggle({ isCollapsed }: { isCollapsed: boolean }) {
  const { theme, setTheme } = useTheme();
  const { lang, setLang, t } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`flex ${isCollapsed ? 'flex-col items-center' : 'items-center justify-between'} gap-2 px-3 py-4 border-t border-border-subtle`}>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className={`flex items-center gap-3 py-2 text-sm font-medium rounded-xl transition-all text-text-muted hover:text-foreground hover:bg-surface ${isCollapsed ? "w-10 justify-center px-0" : "px-3 w-full"}`}
        title={isCollapsed ? t(theme === "dark" ? "theme.light" : "theme.dark") : ""}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        {!isCollapsed && <span className="whitespace-nowrap">{t(theme === "dark" ? "theme.light" : "theme.dark")}</span>}
      </button>

      <button
        onClick={() => setLang(lang === "id" ? "en" : "id")}
        className={`flex items-center gap-3 py-2 text-sm font-medium rounded-xl transition-all text-text-muted hover:text-foreground hover:bg-surface ${isCollapsed ? "w-10 justify-center px-0" : "px-3 w-full"}`}
        title={isCollapsed ? t(lang === "id" ? "lang.en" : "lang.id") : ""}
      >
        <Languages size={18} />
        {!isCollapsed && <span className="whitespace-nowrap uppercase">{lang}</span>}
      </button>
    </div>
  );
}
