import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";
import { SkorKesesuaian } from "./SkorKesesuaian";
import { useI18n } from "@/components/providers/I18nProvider";

interface InstrumenProps {
  data: {
    slug: string;
    nama: string;
    namaEn?: string;
    tipe: string;
    tipeEn?: string;
    risiko: string;
    risikoEn?: string;
    skorKesesuaian: number;
    icon: any;
    desc: string;
    descEn?: string;
  };
}

export function InstrumenCard({ data }: InstrumenProps) {
  const { lang, t } = useI18n();
  const IconComponent = data.icon;
  
  const displayName = lang === "en" ? data.namaEn || data.nama : data.nama;
  const displayDesc = lang === "en" ? data.descEn || data.desc : data.desc;
  const displayRisk = lang === "en" ? data.risikoEn || data.risiko : data.risiko;
  const displayTipe = lang === "en" ? data.tipeEn || data.tipe : data.tipe;

  return (
    <div className="p-5 rounded-2xl bg-surface border border-border-subtle hover:border-primary/40 hover:bg-surface-hover transition-all flex flex-col h-full group relative overflow-hidden">
      {/* Subtle background glow based on score */}
      {data.skorKesesuaian >= 80 && (
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-success/10 rounded-full blur-3xl group-hover:bg-success/20 transition-colors" />
      )}
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-background border border-border-subtle flex items-center justify-center">
            {IconComponent ? <IconComponent className="w-6 h-6 text-primary" /> : <Wallet className="w-6 h-6 text-primary" />}
          </div>
          <div className="px-2.5 py-1 rounded-full bg-surface border border-border-subtle text-[10px] font-semibold tracking-wider uppercase text-text-muted">
            {displayTipe}
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary-foreground transition-colors">{displayName}</h3>
        <p className="text-sm text-text-muted leading-relaxed mb-6 flex-1">{displayDesc}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <span className="text-[10px] font-medium text-text-muted uppercase block mb-1">{t("ensiklopedia.risk")}</span>
            <span className={`text-sm font-semibold ${
              data.risiko.includes('Rendah') ? 'text-success' : data.risiko.includes('Tinggi') ? 'text-danger' : 'text-warning'
            }`}>
              {displayRisk}
            </span>
          </div>
          <SkorKesesuaian score={data.skorKesesuaian} />
        </div>
        
        <Link 
          href={`/dashboard/ensiklopedia/${data.slug}`}
          className="mt-auto w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-surface hover:bg-primary hover:text-foreground border border-border-subtle hover:border-primary font-medium text-sm transition-all"
        >
          {t("ensiklopedia.detail.learnMore")} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
