"use client";

import { ArrowRight, CheckCircle2, TrendingUp, Wallet, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function RekomendasiInstrumen() {
  const recommendations = [
    { 
      title: "Reksa Dana Pasar Uang", 
      allocation: "50%", 
      desc: "Sangat likuid, cocok untuk membangun dana darurat dengan aman.", 
      isPrimary: true,
      icon: <Wallet className="w-5 h-5" />,
      color: "text-blue-400",
      bg: "bg-blue-400/10"
    },
    { 
      title: "Deposito Bank Digital", 
      allocation: "30%", 
      desc: "Bunga dijamin (max LPS), ideal untuk mengunci sebagian modal Anda.", 
      isPrimary: false,
      icon: <ShieldCheck className="w-5 h-5" />,
      color: "text-success",
      bg: "bg-success/10"
    },
    { 
      title: "Reksa Dana Pendapatan Tetap", 
      allocation: "20%", 
      desc: "Return sedikit lebih tinggi melalui Obligasi Negara, untuk target 1-3 tahun.", 
      isPrimary: false,
      icon: <TrendingUp className="w-5 h-5" />,
      color: "text-purple-400",
      bg: "bg-purple-400/10"
    },
  ];

  return (
    <div className="p-8 rounded-3xl bg-surface border border-border-subtle shadow-sm relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-success/20 text-success">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          Strategi & Rekomendasi
        </h3>
        <p className="text-sm text-text-muted font-medium bg-black/20 px-3 py-1 rounded-full border border-white/5">
          Berdasarkan Profil Penjaga Stabil
        </p>
      </div>
      
      <div className="grid gap-4 mb-8">
        {recommendations.map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ x: 8 }}
            className={`group p-5 rounded-2xl border transition-all ${
              item.isPrimary 
                ? 'bg-primary/5 border-primary/20 shadow-md shadow-primary/5' 
                : 'bg-background/40 border-border-subtle hover:border-border'
            } flex flex-col sm:flex-row sm:items-center justify-between gap-6`}
          >
            <div className="flex items-start gap-5">
              <div className={`p-3 rounded-xl ${item.bg} ${item.color} shrink-0 group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-foreground text-lg mb-1">{item.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed max-w-md">{item.desc}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0 px-6 border-l border-border-subtle/50">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Alokasi Ideal</span>
              <span className={`text-3xl font-black ${item.color}`}>{item.allocation}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-end pt-4 border-t border-border-subtle/50">
        <Link href="/dashboard/ensiklopedia" className="group flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors">
          Eksplorasi Instrumen Lainnya 
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
