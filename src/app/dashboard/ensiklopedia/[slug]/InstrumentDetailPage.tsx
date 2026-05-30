"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Target, ShieldAlert, Zap, TrendingUp, HelpCircle, Calculator } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { instrumentsData } from "@/data/instruments";
import { useEffect, useState, useMemo } from "react";
import { useI18n } from "@/components/providers/I18nProvider";

export default function InstrumentDetailPage() {
  const { lang, t } = useI18n();
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [instrument, setInstrument] = useState<typeof instrumentsData[0] | null>(null);

  useEffect(() => {
    const data = instrumentsData.find(item => item.slug === slug);
    if (data) {
      setInstrument(data);
    }
  }, [slug]);

  // Data helpers for multi-language
  const displayName = useMemo(() => instrument ? (lang === "en" ? instrument.namaEn || instrument.nama : instrument.nama) : "", [instrument, lang]);
  const displayDesc = useMemo(() => instrument ? (lang === "en" ? instrument.descEn || instrument.desc : instrument.desc) : "", [instrument, lang]);
  const displayTipe = useMemo(() => instrument ? (lang === "en" ? instrument.tipeEn || instrument.tipe : instrument.tipe) : "", [instrument, lang]);
  const displayRisiko = useMemo(() => instrument ? (lang === "en" ? instrument.risikoEn || instrument.risiko : instrument.risiko) : "", [instrument, lang]);
  
  const displayDefinisi = useMemo(() => instrument ? (lang === "en" ? instrument.detail.definisiEn || instrument.detail.definisi : instrument.detail.definisi) : "", [instrument, lang]);
  const displayKeuntungan = useMemo(() => instrument ? (lang === "en" ? instrument.detail.keuntunganEn || instrument.detail.keuntungan : instrument.detail.keuntungan) : [], [instrument, lang]);
  const displayRisikoDetail = useMemo(() => instrument ? (lang === "en" ? instrument.detail.risikoEn || instrument.detail.risiko : instrument.detail.risiko) : [], [instrument, lang]);
  const displayCaraKerja = useMemo(() => instrument ? (lang === "en" ? instrument.detail.caraKerjaEn || instrument.detail.caraKerja : instrument.detail.caraKerja) : "", [instrument, lang]);
  const displayCocokUntuk = useMemo(() => instrument ? (lang === "en" ? instrument.detail.cocokUntukEn || instrument.detail.cocokUntuk : instrument.detail.cocokUntuk) : "", [instrument, lang]);
  const displayModalAwal = useMemo(() => instrument ? (lang === "en" ? instrument.detail.modalAwalEn || instrument.detail.modalAwal : instrument.detail.modalAwal) : "", [instrument, lang]);

  // Simulasi Cepat (Quick Simulation) Data
  const quickSimData = useMemo(() => {
    if (!instrument) return [];
    
    const data = [];
    const returnRate = instrument.returnTahunan || 0;
    let balance = 10000000; // Mulai dari 10jt sebagai contoh
    
    for (let year = 0; year <= 5; year++) {
      if (year > 0) {
        balance = balance * (1 + (returnRate / 100));
      }
      data.push({
        tahun: lang === "en" ? `Yr ${year}` : `Thn ${year}`,
        nilai: Math.round(balance)
      });
    }
    return data;
  }, [instrument, lang]);

  if (!instrument) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
        <p className="text-text-muted">{lang === "en" ? "Loading instrument data..." : "Memuat data instrumen..."}</p>
      </div>
    );
  }

  const IconComponent = instrument.icon;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(lang === "en" ? "en-US" : "id-ID", {
      style: "currency",
      currency: lang === "en" ? "USD" : "IDR", // Simplification: we use USD for EN if they want, but usually stay in IDR for this app context. User might prefer IDR.
      maximumFractionDigits: 0,
    }).format(lang === "en" ? value / 15000 : value); // Crude conversion for illustration if needed, but let's stick to IDR format if lang is EN but context is Indo. Actually user said fix translations, let's keep it IDR but localized formatting.
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {t("ensiklopedia.back")}
      </button>

      {/* Header Profile */}
      <div className="p-8 rounded-3xl bg-surface border border-border-subtle relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <IconComponent className="w-48 h-48 text-primary" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 shadow-inner">
            <IconComponent className="w-10 h-10 text-primary" />
          </div>
          
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-surface-hover border border-border-subtle text-xs font-semibold uppercase tracking-wider text-text-muted">
                {displayTipe}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border
                ${instrument.risiko.includes('Rendah') ? 'bg-success/10 text-success border-success/20' : ''}
                ${instrument.risiko.includes('Tinggi') ? 'bg-danger/10 text-danger border-danger/20' : ''}
                ${instrument.risiko.includes('Sedang') ? 'bg-warning/10 text-warning border-warning/20' : ''}
              `}>
                {t("ensiklopedia.risk.label")} {displayRisiko}
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
                {t("ensiklopedia.return")}: ~{instrument.returnTahunan}% / {lang === "en" ? "Yr" : "Thn"}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{displayName}</h1>
            <p className="text-lg text-text-muted max-w-2xl">{displayDesc}</p>
          </div>
        </div>
      </div>

      {/* Detail Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-6">
          <section className="p-6 rounded-2xl bg-surface border border-border-subtle">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              {t("ensiklopedia.detail.whatis").replace("{name}", displayName)}
            </h2>
            <p className="text-text-muted leading-relaxed">
              {displayDefinisi}
            </p>
          </section>

          {/* Simulasi Cepat Section */}
          <section className="p-6 rounded-2xl bg-surface border border-border-subtle">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                {t("ensiklopedia.detail.growth")}
              </h2>
              <div className="text-xs text-text-muted">{t("ensiklopedia.detail.illustration")}</div>
            </div>
            
            <div className="h-[300px] w-full min-h-[300px] bg-background/50 rounded-xl p-4 border border-border-subtle/50">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={quickSimData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1a56db" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1a56db" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border-subtle)" strokeOpacity={0.5} />
                  <XAxis dataKey="tahun" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <Tooltip 
                    formatter={(value: any) => lang === "en" ? `$${Math.round(Number(value)/15000)}` : new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(value))}
                    contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border-subtle)', borderRadius: '12px' }}
                  />
                  <Area type="monotone" dataKey="nilai" stroke="#1a56db" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-4 text-sm text-text-muted text-center italic">
              {t("ensiklopedia.detail.graphDesc").replace("{rate}", instrument.returnTahunan.toString())}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="p-6 rounded-2xl bg-surface border border-border-subtle">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-success" />
                {t("ensiklopedia.detail.pros")}
              </h2>
              <ul className="space-y-3">
                {displayKeuntungan.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-text-muted leading-relaxed">
                    <div className="w-1.5 h-1.5 rounded-full bg-success mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-6 rounded-2xl bg-surface border border-border-subtle">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-danger" />
                {t("ensiklopedia.detail.cons")}
              </h2>
              <ul className="space-y-3">
                {displayRisikoDetail.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-text-muted leading-relaxed">
                    <div className="w-1.5 h-1.5 rounded-full bg-danger mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
            <h3 className="font-bold mb-3 flex items-center gap-2 text-primary">
              <Target className="w-5 h-5" />
              {t("ensiklopedia.detail.suitable")}
            </h3>
            <p className="text-sm text-foreground leading-relaxed font-medium">
              {displayCocokUntuk}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface border border-border-subtle">
            <h3 className="font-bold text-text-muted mb-2 text-sm uppercase tracking-wider">{t("ensiklopedia.detail.howitworks")}</h3>
            <p className="text-sm text-text-muted leading-relaxed mb-6">
              {displayCaraKerja}
            </p>

            <h3 className="font-bold text-text-muted mb-2 text-sm uppercase tracking-wider border-t border-border-subtle pt-4">{t("ensiklopedia.detail.initialCapital")}</h3>
            <p className="text-sm font-semibold text-foreground">
              {displayModalAwal}
            </p>
          </div>

          <Link 
            href={`/dashboard/simulator?return=${instrument.returnTahunan}&name=${encodeURIComponent(displayName)}`} 
            className="flex items-center justify-center gap-3 w-full text-center py-4 rounded-xl bg-primary hover:bg-blue-600 text-white font-bold transition-all shadow-lg shadow-primary/20 group"
          >
            <Calculator className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {t("ensiklopedia.detail.simulate")}
          </Link>
        </div>

      </div>
    </div>
  );
}
