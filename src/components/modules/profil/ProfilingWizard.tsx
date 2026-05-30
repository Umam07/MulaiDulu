"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

const questions = [
  {
    id: 1,
    question: "Apa tujuan utama Anda mulai berinvestasi?",
    options: [
      { text: "Membangun dana darurat agar hidup aman", score: 1 },
      { text: "Menyiapkan dana pensiun di hari tua", score: 2 },
      { text: "Mencari tambahan pendapatan (passive income)", score: 3 },
      { text: "Mengembangkan kekayaan secepat mungkin", score: 4 },
    ]
  },
  {
    id: 2,
    question: "Jika nilai investasi Anda tiba-tiba turun 20% dalam seminggu, apa yang Anda rasakan dan lakukan?",
    options: [
      { text: "Sangat panik dan jual semua agar tidak rugi lebih banyak", score: 1 },
      { text: "Khawatir, lalu menjual sebagian agar aman", score: 2 },
      { text: "Diam saja, sabar menunggu pasar kembali pulih", score: 3 },
      { text: "Melihatnya sebagai peluang dan beli lebih banyak", score: 4 },
    ]
  },
  {
    id: 3,
    question: "Berapa lama Anda berencana tidak akan mencairkan dana investasi ini?",
    options: [
      { text: "Bisa sewaktu-waktu (kurang dari 1 tahun)", score: 1 },
      { text: "Sekitar 1 sampai 3 tahun", score: 2 },
      { text: "Sekitar 3 sampai 5 tahun", score: 3 },
      { text: "Jangka panjang, lebih dari 5 tahun", score: 4 },
    ]
  },
  {
    id: 4,
    question: "Berapa persentase pendapatan Anda yang bisa ditabung setiap bulannya secara konsisten?",
    options: [
      { text: "Sulit, di bawah 5%", score: 1 },
      { text: "Kira-kira 5% sampai 10%", score: 2 },
      { text: "Lumayan baik, sekitar 10% - 20%", score: 3 },
      { text: "Sangat baik, lebih dari 20%", score: 4 },
    ]
  },
  {
    id: 5,
    question: "Bagaimana Anda menilai tingkat pengetahuan Anda tentang instrumen investasi?",
    options: [
      { text: "Sangat pemula, hanya tahu tabungan atau emas fisik", score: 1 },
      { text: "Cukup tahu, paham cara kerja reksa dana & obligasi", score: 2 },
      { text: "Paham teknis, bisa menganalisa laporan keuangan saham", score: 3 },
      { text: "Ahli, mengerti derivatif, opsi, dan strategi kompleks", score: 4 },
    ]
  },
  {
    id: 6,
    question: "Jika Anda kehilangan pekerjaan besok, berapa lama tabungan Anda dapat menopang gaya hidup Anda?",
    options: [
      { text: "Kurang dari 1 bulan (sangat kritis)", score: 1 },
      { text: "1 sampai 3 bulan (perlu waspada)", score: 2 },
      { text: "3 sampai 6 bulan (cukup aman)", score: 3 },
      { text: "Lebih dari 6 bulan (sangat aman)", score: 4 },
    ]
  },
  {
    id: 7,
    question: "Manakah dari pernyataan berikut yang paling menggambarkan prioritas investasi Anda?",
    options: [
      { text: "Menghindari kerugian sedikitpun (Keamanan utama)", score: 1 },
      { text: "Menjaga daya beli terhadap inflasi (Stabil)", score: 2 },
      { text: "Pertumbuhan modal yang moderat jangka menengah", score: 3 },
      { text: "Pertumbuhan agresif tanpa peduli fluktuasi jangka pendek", score: 4 },
    ]
  },
  {
    id: 8,
    question: "Anda mendengar berita ekonomi sedang tidak stabil dan bursa saham mulai turun. Apa tindakan Anda?",
    options: [
      { text: "Segera tarik semua dana ke kas/deposito", score: 1 },
      { text: "Menunggu dan melihat perkembangan (Wait and see)", score: 2 },
      { text: "Tetap rutin investasi sesuai rencana (DCA)", score: 3 },
      { text: "Menambah porsi investasi karena harga sedang murah", score: 4 },
    ]
  },
  {
    id: 9,
    question: "Dari mana sumber dana utama yang Anda gunakan untuk investasi saat ini?",
    options: [
      { text: "Dana pinjaman atau hutang produktif", score: 1 },
      { text: "Sisa uang yang tidak menentu setiap bulan", score: 2 },
      { text: "Alokasi tetap yang diprioritaskan dari gaji bulanan", score: 3 },
      { text: "Dana menganggur (idle money) yang sudah tidak dibutuhkan", score: 4 },
    ]
  },
  {
    id: 10,
    question: "Apakah Anda memiliki pengalaman investasi yang buruk/merugi di masa lalu?",
    options: [
      { text: "Belum pernah berinvestasi sama sekali", score: 1 },
      { text: "Pernah, dan membuat saya sangat trauma/takut", score: 2 },
      { text: "Pernah, tapi saya menganggapnya sebagai biaya belajar", score: 3 },
      { text: "Sering, dan saya sudah terbiasa dengan siklus pasar", score: 4 },
    ]
  }
];

export function ProfilingWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const router = useRouter();

  const handleSelect = (questionIdx: number, score: number) => {
    setAnswers({ ...answers, [questionIdx]: score });
  };

  const nextStep = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Calculate scores for each dimension
      // Toleransi Risiko: Q2, Q7, Q8, Q10 (max 16)
      const riskScore = ((answers[1] || 0) + (answers[6] || 0) + (answers[7] || 0) + (answers[9] || 0)) / 16 * 100;
      // Kapasitas Finansial: Q4, Q6, Q9 (max 12)
      const capScore = ((answers[3] || 0) + (answers[5] || 0) + (answers[8] || 0)) / 12 * 100;
      // Pengetahuan Pasar: Q5, Q10 (max 8)
      const knowScore = ((answers[4] || 0) + (answers[9] || 0)) / 8 * 100;
      // Jangka Waktu: Q3, Q1 (max 8)
      const timeScore = ((answers[2] || 0) + (answers[0] || 0)) / 8 * 100;

      const profileData = {
        risk: Math.round(riskScore),
        capacity: Math.round(capScore),
        knowledge: Math.round(knowScore),
        horizon: Math.round(timeScore),
        lastUpdated: new Date().toISOString(),
        answers: answers
      };

      localStorage.setItem("investor_profile", JSON.stringify(profileData));

      // Simulate AI analysis taking some time to feel like real intelligence
      setIsAnalyzing(true);
      setTimeout(() => {
        router.push("/dashboard/profil");
      }, 3000);
    }
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center min-h-[60vh]">
        <div className="w-20 h-20 relative mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-border-subtle" />
          <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <CheckCircle2 className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 animate-[fadeIn_0.5s_ease-out_2.5s_forwards]" />
        </div>
        <h2 className="text-3xl font-bold mb-4">AI Sedang Menganalisis...</h2>
        <p className="text-text-muted max-w-md mx-auto leading-relaxed">
          Menyusun persona Anda dan menyesuaikan rekomendasi instrumen yang paling tepat berdasarkan kondisi pasar dan suku bunga hari ini.
        </p>
      </div>
    );
  }

  const currentQ = questions[step];
  const hasAnswered = answers[step] !== undefined;

  return (
    <div className="max-w-2xl mx-auto py-12">
      {/* Progress */}
      <div className="mb-12">
        <div className="flex justify-between text-sm text-text-muted font-medium mb-3">
          <span>Pertanyaan {step + 1} dari {questions.length}</span>
          <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
        </div>
        <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-3xl font-bold mb-8 leading-tight">{currentQ.question}</h2>
          
          <div className="space-y-4">
            {currentQ.options.map((opt, idx) => {
              const isSelected = answers[step] === opt.score;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(step, opt.score)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all ${
                    isSelected 
                      ? "bg-primary/10 border-primary text-foreground shadow-[0_0_15px_rgba(26,86,219,0.2)]" 
                      : "bg-surface border-border-subtle hover:border-border-subtle text-text-muted hover:bg-surface-hover"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? "border-primary bg-primary" : "border-neutral-500"
                    }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <span className="text-lg">{opt.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-12 pt-8 border-t border-border-subtle">
        <button
          onClick={prevStep}
          disabled={step === 0}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-surface text-text-muted"
        >
          <ArrowLeft className="w-5 h-5" /> Kembali
        </button>
        
        <button
          onClick={nextStep}
          disabled={!hasAnswered}
          className="inline-flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary/90 text-foreground rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_14px_0_rgba(26,86,219,0.39)]"
        >
          {step === questions.length - 1 ? "Lihat Hasil Analisis" : "Selanjutnya"} <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
