"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from "recharts";
import { Calculator, TrendingUp, AlertCircle, Info } from "lucide-react";

function SimulatorContent() {
  const searchParams = useSearchParams();
  
  const [modalAwal, setModalAwal] = useState<number>(10000000);
  const [nabungBulanan, setNabungBulanan] = useState<number>(1000000);
  const [tenor, setTenor] = useState<number>(10);
  const [returnRate, setReturnRate] = useState<number>(8); // Asumsi return per tahun (%)
  const [inflasi, setInflasi] = useState<number>(3); // Asumsi inflasi per tahun (%)
  const [instrumentName, setInstrumentName] = useState<string | null>(null);

  useEffect(() => {
    const r = searchParams.get("return");
    const n = searchParams.get("name");
    if (r) setReturnRate(Number(r));
    if (n) setInstrumentName(n);
  }, [searchParams]);

  // Generate chart data based on inputs
  const chartData = useMemo(() => {
    const data = [];
    let saldoTanpaInvestasi = modalAwal;
    let saldoInvestasi = modalAwal;
    let totalModalMasuk = modalAwal;

    for (let i = 0; i <= tenor; i++) {
      if (i === 0) {
        data.push({
          tahun: `Tahun ${i}`,
          "Tanpa Investasi": saldoTanpaInvestasi,
          "Dengan Investasi": saldoInvestasi,
          "Modal Disetor": totalModalMasuk,
        });
        continue;
      }

      for (let m = 1; m <= 12; m++) {
        saldoTanpaInvestasi += nabungBulanan;
        totalModalMasuk += nabungBulanan;

        const bulananReturn = (returnRate / 100) / 12;
        saldoInvestasi = (saldoInvestasi + nabungBulanan) * (1 + bulananReturn);
      }

      data.push({
        tahun: `Tahun ${i}`,
        "Tanpa Investasi": Math.round(saldoTanpaInvestasi),
        "Dengan Investasi": Math.round(saldoInvestasi),
        "Modal Disetor": Math.round(totalModalMasuk),
      });
    }
    return data;
  }, [modalAwal, nabungBulanan, tenor, returnRate, inflasi]);

  const finalTanpaInvestasi = chartData[chartData.length - 1]["Tanpa Investasi"];
  const finalDenganInvestasi = chartData[chartData.length - 1]["Dengan Investasi"];
  const finalModalDisetor = chartData[chartData.length - 1]["Modal Disetor"];
  
  const nilaiRiilTanpaInvestasi = finalTanpaInvestasi / Math.pow(1 + (inflasi / 100), tenor);
  const nilaiRiilDenganInvestasi = finalDenganInvestasi / Math.pow(1 + (inflasi / 100), tenor);

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatCompact = (value: number) => {
    if (value >= 1000000000) return `Rp ${(value / 1000000000).toFixed(1)}M`;
    if (value >= 1000000) return `Rp ${(value / 1000000).toFixed(0)}Jt`;
    return formatRupiah(value);
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Calculator className="w-8 h-8 text-primary" />
          Simulator Skenario {instrumentName && <span className="text-primary/60 text-2xl font-medium">: {instrumentName}</span>}
        </h1>
        <p className="text-text-muted">
          Lihat sendiri keajaiban <strong className="text-foreground">Compound Interest</strong> (Bunga Berbunga) dan mengapa berinvestasi mengalahkan menabung biasa.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-surface border border-border-subtle shadow-sm">
            <h3 className="text-lg font-bold mb-6">Atur Skenario Anda</h3>
            
            <div className="space-y-5">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-text-muted">Modal Awal</label>
                  <span className="text-sm font-bold text-primary">{formatRupiah(modalAwal)}</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100000000" step="1000000"
                  value={modalAwal} 
                  onChange={(e) => setModalAwal(Number(e.target.value))}
                  className="w-full h-2 bg-border-subtle rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-text-muted">Nabung per Bulan</label>
                  <span className="text-sm font-bold text-primary">{formatRupiah(nabungBulanan)}</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="50000000" step="500000"
                  value={nabungBulanan} 
                  onChange={(e) => setNabungBulanan(Number(e.target.value))}
                  className="w-full h-2 bg-border-subtle rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-text-muted">Jangka Waktu</label>
                  <span className="text-sm font-bold text-primary">{tenor} Tahun</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="40" step="1"
                  value={tenor} 
                  onChange={(e) => setTenor(Number(e.target.value))}
                  className="w-full h-2 bg-border-subtle rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-text-muted">Asumsi Imbal Hasil</label>
                  <span className="text-sm font-bold text-success">{returnRate}% per tahun</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="50" step="0.5"
                  value={returnRate} 
                  onChange={(e) => setReturnRate(Number(e.target.value))}
                  className="w-full h-2 bg-border-subtle rounded-lg appearance-none cursor-pointer accent-success"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-text-muted">Asumsi Inflasi</label>
                  <span className="text-sm font-bold text-danger">{inflasi}% per tahun</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="15" step="0.5"
                  value={inflasi} 
                  onChange={(e) => setInflasi(Number(e.target.value))}
                  className="w-full h-2 bg-border-subtle rounded-lg appearance-none cursor-pointer accent-danger"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 flex gap-3 text-sm text-foreground">
            <Info className="w-5 h-5 text-primary shrink-0" />
            <p>
              Inflasi menggerus daya beli uang Anda. Bunga bank (<span className="font-semibold">~2% per tahun</span>) seringkali tidak cukup untuk mengimbangi inflasi (<span className="font-semibold">~{inflasi}%</span>).
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl border border-border-subtle bg-surface">
              <div className="text-sm font-medium text-text-muted mb-1 flex items-center gap-2">
                Tanpa Investasi
                <span className="px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[10px] text-neutral-500 font-semibold">
                  (Celengan/Rekening Biasa)
                </span>
              </div>
              <div className="text-2xl font-bold mb-4">{formatRupiah(finalTanpaInvestasi)}</div>
              
              <div className="pt-4 border-t border-border-subtle">
                <div className="text-xs text-text-muted mb-1">Daya Beli Riil (Dipotong Inflasi {inflasi}%)</div>
                <div className="text-lg font-bold text-danger">{formatRupiah(nilaiRiilTanpaInvestasi)}</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-primary/30 bg-primary/5 shadow-[0_0_30px_rgba(26,86,219,0.1)] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp className="w-24 h-24 text-primary" />
              </div>
              <div className="text-sm font-medium text-primary mb-1 flex items-center gap-2 relative z-10">
                Dengan Investasi
                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-[10px] text-primary font-bold">
                  ({returnRate}% per tahun)
                </span>
              </div>
              <div className="text-3xl font-bold text-primary mb-4 relative z-10">{formatRupiah(finalDenganInvestasi)}</div>
              
              <div className="pt-4 border-t border-primary/20 relative z-10">
                <div className="text-xs text-text-muted mb-1">Daya Beli Riil (Dipotong Inflasi {inflasi}%)</div>
                <div className="text-lg font-bold text-success">{formatRupiah(nilaiRiilDenganInvestasi)}</div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-surface border border-border-subtle shadow-sm h-[400px]">
            <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-6">Proyeksi Pertumbuhan Kekayaan</h3>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInvestasi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1a56db" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1a56db" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTanpaInvestasi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="tahun" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} minTickGap={20} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={formatCompact} tickLine={false} axisLine={false} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border-subtle)" />
                <Tooltip 
                  formatter={(value: any) => formatRupiah(Number(value))}
                  contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border-subtle)', borderRadius: '12px', color: 'var(--color-foreground)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="Dengan Investasi" stroke="#1a56db" strokeWidth={3} fillOpacity={1} fill="url(#colorInvestasi)" />
                <Area type="monotone" dataKey="Tanpa Investasi" stroke="#64748b" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorTanpaInvestasi)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SimulatorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Memuat Simulator...</div>}>
      <SimulatorContent />
    </Suspense>
  );
}
