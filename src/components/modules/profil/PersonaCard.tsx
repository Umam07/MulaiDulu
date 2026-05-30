"use client";

import { ShieldCheck, Target, AlertTriangle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function PersonaCard({ risk = 20 }: { risk?: number }) {
  const getPersona = () => {
    if (risk < 30) {
      return {
        title: "Penjaga Stabil",
        emoji: "🛡️",
        desc: "Anda adalah tipe konservatif-pragmatis yang memprioritaskan keamanan modal di atas segalanya. Sangat cocok untuk instrumen berisiko rendah karena Anda ingin melindungi dana dari gejolak pasar yang tinggi.",
        focus: "Tabungan Darurat",
        avoid: "Saham & Kripto"
      };
    } else if (risk < 70) {
      return {
        title: "Penjelajah Moderat",
        emoji: "🧭",
        desc: "Anda memiliki keseimbangan antara keinginan untuk tumbuh dan kebutuhan akan keamanan. Anda siap menerima fluktuasi pasar jangka pendek demi keuntungan yang lebih baik dari inflasi.",
        focus: "Reksa Dana Campuran",
        avoid: "Trading Harian"
      };
    } else {
      return {
        title: "Pemangsa Agresif",
        emoji: "🦅",
        desc: "Anda fokus pada pertumbuhan modal maksimal dan memahami risiko tinggi adalah bagian dari perjalanan. Anda memiliki mental baja untuk menghadapi penurunan pasar demi potensi cuan besar.",
        focus: "Saham & Kripto",
        avoid: "Terlalu Banyak Kas"
      };
    }
  };

  const persona = getPersona();

  return (
    <div className="group relative p-8 md:p-12 rounded-[2rem] bg-surface border border-border-subtle overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50 transition-opacity group-hover:opacity-100" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4" />
      
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
        <div className="flex-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-blue-400 text-xs font-bold tracking-widest uppercase"
          >
            <Sparkles className="w-3 h-3" />
            Persona Investor
          </motion.div>
          
          <div className="space-y-4">
            <motion.h2 
              key={persona.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-black tracking-tighter flex items-center gap-4"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                {persona.title}
              </span>
              <span className="text-4xl md:text-5xl">{persona.emoji}</span>
            </motion.h2>
            
            <motion.p 
              key={persona.desc}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed font-medium"
            >
              {persona.desc}
            </motion.p>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full lg:w-80 flex flex-col gap-4"
        >
          <div className="group/item p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-5 backdrop-blur-sm hover:bg-white/10 transition-all cursor-default">
            <div className="p-3 rounded-xl bg-primary/20 text-primary group-hover/item:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-text-muted font-bold uppercase tracking-wider mb-0.5">Fokus Utama</div>
              <div className="font-bold text-lg text-foreground">{persona.focus}</div>
            </div>
          </div>
          
          <div className="group/item p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-5 backdrop-blur-sm hover:bg-white/10 transition-all cursor-default">
            <div className="p-3 rounded-xl bg-warning/20 text-warning group-hover/item:scale-110 transition-transform">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-text-muted font-bold uppercase tracking-wider mb-0.5">Hindari Dulu</div>
              <div className="font-bold text-lg text-foreground text-warning/90">{persona.avoid}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
