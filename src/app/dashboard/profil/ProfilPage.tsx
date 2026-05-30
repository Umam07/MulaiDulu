"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Lightbulb, RefreshCw, BarChart3, TrendingUp, Shield, Info } from "lucide-react";
import { motion } from "framer-motion";
import { PersonaCard } from "@/components/modules/profil/PersonaCard";
import { RekomendasiInstrumen } from "@/components/modules/profil/RekomendasiInstrumen";
import { DimensionRadar } from "@/components/modules/profil/DimensionRadar";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function ProfilPage() {
  const [profile, setProfile] = useState({
    risk: 20,
    capacity: 45,
    knowledge: 30,
    horizon: 80
  });

  useEffect(() => {
    const saved = localStorage.getItem("investor_profile");
    if (saved) {
      const parsed = JSON.parse(saved);
      setProfile({
        risk: parsed.risk,
        capacity: parsed.capacity,
        knowledge: parsed.knowledge,
        horizon: parsed.horizon
      });
    }
  }, []);

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 pb-8"
    >
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 tracking-tight">Profil Investor Anda</h1>
          <p className="text-text-muted">Hasil analisis personal berdasarkan kondisi keuangan dan psikologi Anda.</p>
        </div>
        <Link 
          href="/dashboard/profil/kuis" 
          className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95"
        >
          <RefreshCw className="w-4 h-4 transition-transform group-hover:rotate-180 duration-500" />
          Update Profil
        </Link>
      </motion.div>

      <motion.div variants={item}>
        <PersonaCard risk={profile.risk} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <motion.div variants={item}>
            <RekomendasiInstrumen />
          </motion.div>
          
          <motion.div 
            variants={item}
            className="group relative p-8 rounded-3xl overflow-hidden border border-border-subtle"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10 opacity-50 transition-opacity group-hover:opacity-100" />
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Lightbulb className="w-24 h-24 text-warning" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-warning/20 text-warning">
                  <Lightbulb className="w-5 h-5" /> 
                </div>
                Catatan AI untuk Anda
              </h3>
              <div className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  Fokus utama Anda saat ini adalah membangun <strong className="text-foreground">tabungan darurat untuk 6 bulan pengeluaran</strong>. Hindari tergiur keuntungan instan dari saham individu atau kripto sebelum fondasi keuangan Anda kuat. 
                </p>
                <div className="flex gap-4 p-4 rounded-2xl bg-black/20 border border-white/5">
                  <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-sm">
                    Mengingat <em className="text-foreground italic">BI Rate</em> saat ini stabil di angka tinggi (6.25%), Reksa Dana Pasar Uang dan Deposito menawarkan <span className="text-success font-medium">return</span> yang sangat menarik (bisa 5-6% per tahun) yang nyaris tanpa risiko untuk profil <strong>Penjaga Stabil</strong> seperti Anda.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div variants={item} className="space-y-6">
          <div className="p-6 rounded-3xl bg-surface border border-border-subtle h-full flex flex-col">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Skor Dimensi Investor
            </h3>
            
            <DimensionRadar data={[
              { subject: "Toleransi Risiko", A: profile.risk, fullMark: 100 },
              { subject: "Kapasitas Finansial", A: profile.capacity, fullMark: 100 },
              { subject: "Pengetahuan Pasar", A: profile.knowledge, fullMark: 100 },
              { subject: "Jangka Waktu", A: profile.horizon, fullMark: 100 },
            ]} />

            <div className="space-y-5 mt-4">
              <DimensionBar label="Toleransi Risiko" value={profile.risk} color={profile.risk < 30 ? "bg-danger" : profile.risk < 70 ? "bg-warning" : "bg-success"} desc={profile.risk < 30 ? "Sangat Rendah" : profile.risk < 70 ? "Menengah" : "Agresif"} icon={<Shield className="w-3.5 h-3.5" />} />
              <DimensionBar label="Kapasitas Finansial" value={profile.capacity} color={profile.capacity < 30 ? "bg-danger" : profile.capacity < 70 ? "bg-warning" : "bg-success"} desc={profile.capacity < 30 ? "Rendah" : profile.capacity < 70 ? "Cukup" : "Sangat Kuat"} icon={<TrendingUp className="w-3.5 h-3.5" />} />
              <DimensionBar label="Pengetahuan Pasar" value={profile.knowledge} color={profile.knowledge < 30 ? "bg-danger" : profile.knowledge < 70 ? "bg-warning" : "bg-success"} desc={profile.knowledge < 30 ? "Pemula" : profile.knowledge < 70 ? "Paham" : "Expert"} icon={<Info className="w-3.5 h-3.5" />} />
              <DimensionBar label="Jangka Waktu" value={profile.horizon} color={profile.horizon < 30 ? "bg-danger" : profile.horizon < 70 ? "bg-warning" : "bg-success"} desc={profile.horizon < 30 ? "Pendek" : profile.horizon < 70 ? "Menengah" : "Panjang"} icon={<TrendingUp className="w-3.5 h-3.5" />} />
            </div>

            <div className="mt-auto pt-8 text-xs text-text-muted text-center italic">
              * Skor dihitung secara dinamis dari jawaban kuis terakhir Anda.
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function DimensionBar({ label, value, color, desc, icon }: { label: string, value: number, color: string, desc: string, icon: React.ReactNode }) {
  return (
    <div className="group">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-text-muted font-medium flex items-center gap-1.5">
          {icon}
          {label}
        </span>
        <span className="text-foreground font-semibold">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-black/30 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.5 }}
          className={`h-full ${color} rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)]`} 
        />
      </div>
      <div className="mt-1 text-[10px] text-text-muted text-right uppercase tracking-wider font-bold opacity-0 group-hover:opacity-100 transition-opacity">
        {desc}
      </div>
    </div>
  );
}
