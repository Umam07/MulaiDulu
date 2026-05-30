import Link from "next/link";
import { AlertTriangle, TrendingUp, DollarSign, Activity, ArrowUpRight, ArrowDownRight, Sparkles, ChevronRight } from "lucide-react";

export default function DashboardOverview() {
  return (
    <div className="space-y-10 pb-10">
      {/* Hero & Greeting Section */}
      <div className="relative">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Selamat datang kembali, Budi!
          </h1>
          <p className="text-text-muted text-lg">
            Berikut ringkasan kondisi ekonomi hari ini dan status profil Anda.
          </p>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition-all hover:border-primary/30">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px] transition-all group-hover:bg-primary/30" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue-600/10 blur-[80px]" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary/80">
                AI Insight Harian
              </span>
              <p className="text-xs text-text-muted">Diperbarui: 12 Mei 2026, 09:00 WIB</p>
            </div>
          </div>
          
          <p className="text-xl leading-relaxed text-foreground/90 font-medium max-w-4xl">
            "IHSG sedang mengalami koreksi tipis, namun BI Rate tetap stabil. Untuk profil <span className="text-primary font-bold">Pemula Bertahap</span> Anda, saat ini adalah waktu yang baik untuk memperkuat porsi <em className="not-italic text-blue-400 font-semibold underline decoration-blue-400/30 underline-offset-4">Reksa Dana Pasar Uang</em> sebelum mengalihkan dana ke saham."
          </p>
          
          <div className="mt-8 flex items-center gap-4">
            <button className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(26,86,219,0.4)]">
              Detail Analisis
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="text-sm text-text-muted italic">Bersumber dari 12 data pasar real-time</span>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="IHSG" 
          value="7,245.12" 
          change="-0.4%" 
          isPositive={false}
          icon={<Activity className="text-primary w-5 h-5" />}
          sparkline={[40, 35, 45, 30, 25, 28, 22]}
        />
        <StatCard 
          title="BI Rate" 
          value="6.25%" 
          change="Tetap" 
          isPositive={true}
          icon={<TrendingUp className="text-success w-5 h-5" />}
          sparkline={[60, 60, 60, 60, 60, 60, 60]}
        />
        <StatCard 
          title="USD / IDR" 
          value="Rp 16,150" 
          change="+0.1%" 
          isPositive={false}
          icon={<DollarSign className="text-warning w-5 h-5" />}
          sparkline={[30, 32, 35, 38, 40, 42, 45]}
        />
        <StatCard 
          title="Status Profil" 
          value="Moderat" 
          change="Stabil" 
          isPositive={true}
          icon={<AlertTriangle className="text-blue-400 w-5 h-5" />}
          sparkline={[50, 50, 52, 55, 55, 53, 50]}
        />
      </div>

      {/* Recommended Action & Market Snapshot */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 group relative overflow-hidden rounded-3xl border border-white/5 bg-surface p-8 transition-all hover:border-white/10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Rekomendasi Tindakan</h2>
            <Link href="/dashboard/tasks" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
              Lihat Semua <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="space-y-4">
            <div className="group/item flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/5 transition-all hover:bg-white/[0.05] hover:border-primary/20 cursor-pointer">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-warning/10 flex items-center justify-center mt-1 group-hover/item:scale-110 transition-transform">
                  <AlertTriangle className="text-warning w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1 text-lg">Update Profil Risiko Anda</h3>
                  <p className="text-text-muted leading-relaxed">Kondisi ekonomi berubah sejak 3 bulan lalu. Perbarui profil Anda untuk rekomendasi yang lebih akurat.</p>
                </div>
              </div>
              <Link href="/dashboard/profil/kuis" className="ml-4 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all whitespace-nowrap">
                Mulai Kuis
              </Link>
            </div>
            
            <div className="group/item flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/5 transition-all hover:bg-white/[0.05] hover:border-primary/20 cursor-pointer">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mt-1 group-hover/item:scale-110 transition-transform">
                  <TrendingUp className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1 text-lg">Eksplorasi Instrumen Baru</h3>
                  <p className="text-text-muted leading-relaxed">Pasar obligasi sedang menunjukkan tren positif. Pelajari lebih lanjut di Ensiklopedia.</p>
                </div>
              </div>
              <Link href="/dashboard/ensiklopedia" className="ml-4 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all whitespace-nowrap">
                Pelajari
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-surface p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Market Snapshot</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-success">Live</span>
            </div>
          </div>
          <div className="space-y-6">
            <MarketItem label="Crypto (BTC)" value="$64,230" change="+2.4%" isPositive={true} />
            <MarketItem label="Gold (ANTM)" value="Rp 1.340k" change="-0.2%" isPositive={false} />
            <MarketItem label="Oil (WTI)" value="$78.45" change="+1.1%" isPositive={true} />
            
            <div className="pt-6 border-t border-white/5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-text-muted">Fear & Greed Index</span>
                <span className="text-sm font-bold text-success">65 - Greed</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-danger via-warning to-success w-[65%] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, isPositive, icon, sparkline }: { title: string, value: string, change: string, isPositive: boolean, icon: React.ReactNode, sparkline: number[] }) {
  return (
    <div className="group relative p-6 rounded-3xl bg-surface border border-white/5 flex flex-col transition-all hover:border-primary/20 hover:translate-y-[-4px] cursor-pointer">
      <div className="flex items-center justify-between mb-6">
        <div className="p-2.5 rounded-xl bg-white/5 group-hover:bg-primary/10 transition-colors">
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
          change === 'Tetap' ? 'bg-white/5 text-text-muted' : 
          isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
        }`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </div>
      </div>
      
      <div className="mb-4">
        <span className="text-sm font-medium text-text-muted block mb-1 group-hover:text-foreground transition-colors">{title}</span>
        <span className="text-3xl font-bold tracking-tight">{value}</span>
      </div>

      <div className="mt-auto h-12 w-full flex items-end gap-1 px-1">
        {sparkline.map((h, i) => (
          <div 
            key={i} 
            className={`flex-1 rounded-t-sm transition-all duration-500 group-hover:opacity-80 ${isPositive ? 'bg-success/30' : 'bg-danger/30'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function MarketItem({ label, value, change, isPositive }: { label: string, value: string, change: string, isPositive: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-text-muted">{label}</p>
        <p className="font-bold">{value}</p>
      </div>
      <span className={`text-xs font-bold ${isPositive ? 'text-success' : 'text-danger'}`}>
        {change}
      </span>
    </div>
  );
}
