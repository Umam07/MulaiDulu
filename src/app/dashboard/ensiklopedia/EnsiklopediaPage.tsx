"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";
import { InstrumenCard } from "@/components/modules/ensiklopedia/InstrumenCard";
import { useI18n } from "@/components/providers/I18nProvider";

import { instrumentsData } from "@/data/instruments";

export default function EnsiklopediaPage() {
  const { lang, t } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");
  
  const categories = [
    t("ensiklopedia.category.all"), 
    "Kolektif", "Surat Utang", "Perbankan", "Komoditas", "Langsung", "Aset Digital"
  ];
  
  const [activeCategory, setActiveCategory] = useState(t("ensiklopedia.category.all"));

  const filteredInstruments = instrumentsData.filter(item => {
    const nameMatch = item.nama.toLowerCase().includes(searchQuery.toLowerCase()) || 
                      (item.namaEn && item.namaEn.toLowerCase().includes(searchQuery.toLowerCase()));
    const descMatch = item.desc.toLowerCase().includes(searchQuery.toLowerCase()) || 
                      (item.descEn && item.descEn.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchSearch = nameMatch || descMatch;
    
    const matchCategory = activeCategory === t("ensiklopedia.category.all") || item.tipe === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          {t("ensiklopedia.title")}
        </h1>
        <p className="text-text-muted">
          {t("ensiklopedia.subtitle")}
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/20 to-background border border-primary/20 flex flex-col md:flex-row gap-6 md:items-center">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
          <BookOpen className="w-8 h-8 text-blue-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">{t("ensiklopedia.banner.title")}</h2>
          <p className="text-text-muted leading-relaxed text-sm">
            {t("ensiklopedia.banner.desc")}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="sticky top-0 z-20 -mx-4 md:-mx-8 px-4 md:px-8 py-4 bg-background border-b border-border-subtle/50 transition-all duration-300">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between max-w-6xl mx-auto">
          <div className="relative w-full md:w-96 group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-text-muted group-focus-within:text-primary transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-2.5 border border-border-subtle rounded-xl bg-surface/50 text-foreground placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-surface transition-all"
              placeholder={t("ensiklopedia.search.placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 text-text-muted px-2">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">{t("ensiklopedia.filter")}</span>
              </div>
              <div className="flex items-center gap-2 bg-surface/30 p-1 rounded-2xl border border-border-subtle/30">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      activeCategory === cat 
                        ? "bg-primary text-foreground shadow-lg shadow-primary/20" 
                        : "text-text-muted hover:text-foreground hover:bg-surface/50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredInstruments.length > 0 ? (
          filteredInstruments.map((item) => (
            <InstrumenCard key={item.slug} data={item} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center flex flex-col items-center">
            <Search className="w-12 h-12 text-neutral-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">{t("ensiklopedia.empty")}</h3>
            <p className="text-text-muted">{t("ensiklopedia.empty.desc")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
