"use client";

import { useState, useEffect, useRef } from "react";
import { Wallet, Send, Bot, User, Sparkles, TrendingUp, AlertTriangle, ArrowRight, Calculator, PieChart, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export default function ManajemenPage() {
  const [salary, setSalary] = useState<number>(10000000);
  const [investment, setInvestment] = useState<number>(2000000);
  
  const [salaryDisplay, setSalaryDisplay] = useState("10.000.000");
  const [investmentDisplay, setInvestmentDisplay] = useState("2.000.000");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Halo Budi! 👋 Saya asisten AI MulaiDulu. Saya sudah menganalisis profil risiko Moderat Anda.\n\nAnda bisa bertanya apapun tentang cara mengelola gaji, strategi menghadapi inflasi, atau pembagian porsi investasi yang paling optimal untuk kondisi Anda saat ini. Apa yang ingin Anda diskusikan?",
      sender: "ai",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSalaryChange = (value: string) => {
    const rawValue = value.replace(/\./g, "").replace(/\D/g, "");
    const numValue = rawValue ? parseInt(rawValue) : 0;
    setSalary(numValue);
    setSalaryDisplay(numValue ? numValue.toLocaleString("id-ID") : "");
  };

  const handleInvestmentChange = (value: string) => {
    const rawValue = value.replace(/\./g, "").replace(/\D/g, "");
    const numValue = rawValue ? parseInt(rawValue) : 0;
    setInvestment(numValue);
    setInvestmentDisplay(numValue ? numValue.toLocaleString("id-ID") : "");
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // AI Logic Brain
    setTimeout(() => {
      let aiText = "Maaf, saya kurang mengerti konteksnya. Bisa diperjelas apakah ini terkait alokasi gaji, pemilihan instrumen, atau dampak inflasi?";
      const lowerInput = inputValue.toLowerCase();
      
      if (lowerInput.includes("investasi") || lowerInput.includes("saran") || lowerInput.includes("gaji") || lowerInput.includes("inves")) {
        const ratio = (investment / (salary || 1)) * 100;
        const status = ratio >= 20 ? "Sangat Sehat" : ratio >= 10 ? "Cukup Baik" : "Perlu Ditingkatkan";
        
        aiText = `### 📊 Analisis Strategi Keuangan Anda

Berdasarkan data yang Anda masukkan (Gaji: **${formatRupiah(salary)}** & Investasi: **${formatRupiah(investment)}**), berikut adalah blueprint keuangan yang saya susun khusus untuk Anda:

#### 1. Evaluasi Rasio Menabung
Rasio investasi Anda berada di angka **${ratio.toFixed(1)}%**. 
*Status: **${status}***. 
${ratio >= 20 
  ? "Anda sudah berada di jalur yang tepat! Mempertahankan rasio di atas 20% akan mempercepat kemerdekaan finansial Anda." 
  : "Idealnya, alokasi investasi adalah 20% dari pendapatan. Namun, memulai dengan angka ini sudah merupakan langkah awal yang luar biasa."}

#### 2. Rekomendasi Alokasi Instrumen (Profil Moderat)
Untuk menyeimbangkan antara keamanan dan pertumbuhan, saya menyarankan pembagian berikut:

* **🛡️ SBN / Obligasi (40% - ${formatRupiah(investment * 0.4)})**
  Cocok untuk menjaga modal inti Anda tetap utuh sambil mendapatkan kupon (passive income) tiap bulan yang pajaknya rendah (10%).
* **💧 Reksa Dana Pasar Uang (40% - ${formatRupiah(investment * 0.4)})**
  Gunakan ini sebagai "Cadangan Strategis". Likuiditasnya tinggi, bisa ditarik kapan saja, dan risikonya sangat rendah.
* **🚀 Saham / Reksadana Saham (20% - ${formatRupiah(investment * 0.2)})**
  Alokasikan ke sini untuk melawan inflasi jangka panjang. Fokus pada saham *Blue Chip* atau Indeks IDX30.

#### 3. Ceklist Keamanan (PENTING)
Sebelum Anda terlalu agresif, pastikan:
1. **Dana Darurat**: Sudah tersedia minimal **${formatRupiah((salary - investment) * 6)}** (6x pengeluaran bulanan).
2. **Asuransi**: Minimal memiliki BPJS Kesehatan atau asuransi rawat inap yang aktif.

Apakah Anda ingin saya bantu hitungkan target akumulasi kekayaan Anda dalam 5-10 tahun dengan skema ini?`;
      } 
      else if (lowerInput.includes("inflasi")) {
        aiText = `### ⚠️ Waspada Dampak Inflasi

Inflasi saat ini berada di level **4.5%**. Ini berarti jika uang Anda hanya diam di tabungan bank biasa (bunga < 1%), nilai riil kekayaan Anda sebenarnya sedang menyusut.

**Strategi Mitigasi AI MulaiDulu:**
* **Pindahkan "Idle Cash"**: Jangan simpan uang tunai berlebih di rekening biasa. Pindahkan ke RDPU yang memberikan imbal hasil ~5-6% per tahun.
* **Aset Riil**: Pertimbangkan menambah porsi **Emas** (sebagai pelindung nilai) jika inflasi diprediksi terus naik.
* **Evaluasi Gaya Hidup**: Cek apakah pengeluaran "Lifestyle" Anda naik lebih tinggi dari kenaikan gaji. Jika ya, itu adalah *Lifestyle Inflation*.

Ingin saya simulasikan berapa nilai **${formatRupiah(100000000)}** Anda dalam 10 tahun jika inflasi tetap di level ini?`;
      }
      else if (lowerInput.includes("profil") || lowerInput.includes("saya")) {
        aiText = `### 🎯 Profil Risiko Anda: Moderat

Sebagai investor **Moderat**, Anda adalah tipe yang "Hati-hati tapi Optimis". 

**Karakteristik Anda:**
* Bisa menerima fluktuasi pasar jangka pendek (misal: portofolio turun 5-10%).
* Menginginkan imbal hasil yang lebih tinggi dari deposito bank.
* Membutuhkan keseimbangan antara pendapatan tetap (SBN) dan pertumbuhan modal (Saham).

**Tips Strategi:**
Gunakan strategi **"Core and Satellite"**. Letakkan 80% dana di instrumen aman (Core) and 20% di instrumen agresif (Satellite) untuk mendongkrak performa.`;
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12">
      
      {/* Left: Financial Planning */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-primary" />
            Manajemen Keuangan
          </h1>
          <p className="text-text-muted">Kelola arus kas dan dapatkan strategi investasi berbasis AI.</p>
        </div>

        {/* Budget Input Card */}
        <div className="p-6 rounded-3xl bg-surface border border-border-subtle shadow-sm space-y-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Calculator className="w-5 h-5 text-primary" />
            Rencana Anggaran Bulanan
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">Pendapatan Bersih (Gaji)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-bold text-sm">Rp</span>
                <input 
                  type="text" 
                  value={salaryDisplay} 
                  onChange={(e) => handleSalaryChange(e.target.value)}
                  placeholder="0"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-background border border-border-subtle focus:border-primary outline-none transition-all font-bold text-lg"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">Target Investasi</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-bold text-sm">Rp</span>
                <input 
                  type="text" 
                  value={investmentDisplay} 
                  onChange={(e) => handleInvestmentChange(e.target.value)}
                  placeholder="0"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-background border border-border-subtle focus:border-primary outline-none transition-all font-bold text-lg text-primary"
                />
              </div>
              <div className="flex justify-between text-xs font-medium">
                <span className="text-text-muted">Rasio Investasi: {((investment/(salary || 1))*100).toFixed(0)}%</span>
                <span className={ (investment/(salary || 1)) >= 0.2 ? "text-success flex items-center gap-1" : "text-warning flex items-center gap-1" }>
                  <CheckCircle2 size={12} />
                  {(investment/(salary || 1)) >= 0.2 ? "Sangat Sehat" : "Bisa Ditingkatkan"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/10 to-blue-600/5 border border-primary/20 relative overflow-hidden">
          <Sparkles className="absolute -right-4 -top-4 w-24 h-24 text-primary/10" />
          <h3 className="font-bold text-primary mb-4 flex items-center gap-2 relative z-10">
            <Bot className="w-5 h-5" />
            Rekomendasi AI (Profil Moderat)
          </h3>
          
          <div className="space-y-4 relative z-10">
            <div className="p-3 rounded-xl bg-background/60 border border-border-subtle backdrop-blur-sm">
              <p className="text-sm leading-relaxed">
                "Berdasarkan gaji {formatRupiah(salary)}, Anda memiliki ruang aman untuk investasi sebesar {formatRupiah(investment)}. 
                Karena saat ini inflasi sedang <span className="text-danger font-bold">Naik (4.5%)</span>, saya sarankan alokasi:"
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-success/10 border border-success/20">
                <div className="font-bold text-success mb-1">RDPU (40%)</div>
                <div className="text-text-muted">{formatRupiah(investment * 0.4)}</div>
              </div>
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                <div className="font-bold text-primary mb-1">SBN (40%)</div>
                <div className="text-text-muted">{formatRupiah(investment * 0.4)}</div>
              </div>
              <div className="p-3 rounded-xl bg-warning/10 border border-warning/20">
                <div className="font-bold text-warning mb-1">Emas (20%)</div>
                <div className="text-text-muted">{formatRupiah(investment * 0.2)}</div>
              </div>
              <div className="p-3 rounded-xl bg-danger/10 border border-danger/20">
                <div className="font-bold text-danger mb-1">Inflasi Guard</div>
                <div className="text-text-muted">Aktif</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: AI Chatbot */}
      <div className="lg:col-span-7 flex flex-col h-[700px] rounded-3xl bg-surface border border-border-subtle shadow-xl overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-border-subtle bg-background/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="font-bold text-sm">MulaiDulu Assistant</div>
              <div className="flex items-center gap-1.5 text-[10px] text-success font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                AI Online
              </div>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 hide-scrollbar bg-dots-lighter">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-3 max-w-[85%] ${m.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border shadow-sm
                    ${m.sender === "user" ? "bg-primary text-white border-primary/20" : "bg-surface border-border-subtle"}
                  `}>
                    {m.sender === "user" ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`p-5 rounded-2xl text-sm leading-relaxed shadow-sm
                    ${m.sender === "user" 
                      ? "bg-primary text-white rounded-tr-none" 
                      : "bg-background border border-border-subtle rounded-tl-none text-foreground"
                    }
                  `}>
                    <div className="space-y-2">
                      {m.text.split('\n').map((line, i) => {
                        // Handle Headers
                        if (line.startsWith('### ')) {
                          return <h3 key={i} className="text-lg font-bold mb-2 mt-1 text-primary">{line.replace('### ', '')}</h3>;
                        }
                        if (line.startsWith('#### ')) {
                          return <h4 key={i} className="font-bold mb-1 mt-3 text-foreground">{line.replace('#### ', '')}</h4>;
                        }
                        
                        // Handle Bold text
                        const parts = line.split(/(\*\*.*?\*\*)/g);
                        const formattedLine = parts.map((part, j) => {
                          if (part.startsWith('**') && part.endsWith('**')) {
                            return <strong key={j} className={m.sender === 'user' ? 'text-white underline decoration-white/30 font-bold' : 'text-primary font-extrabold'}>{part.slice(2, -2)}</strong>;
                          }
                          return part;
                        });

                        // Handle Bullet points
                        if (line.trim().startsWith('* ')) {
                          return (
                            <div key={i} className="flex gap-2 ml-1 mb-1">
                              <span className="text-primary">•</span>
                              <span>{formattedLine.slice(0).map(p => (typeof p === 'string' && p.startsWith('* ') ? p.replace('* ', '') : p))}</span>
                            </div>
                          );
                        }
                        
                        return <p key={i} className={line.trim() === '' ? 'h-1' : ''}>{formattedLine}</p>;
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-background border border-border-subtle p-3 rounded-2xl rounded-tl-none flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce [animation-delay:0.4s]" />
              </div>
            </motion.div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-background border-t border-border-subtle">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Tanya AI tentang gaji atau investasi..."
              className="flex-1 bg-surface border border-border-subtle rounded-xl px-4 py-3 outline-none focus:border-primary transition-all text-sm"
            />
            <button 
              onClick={handleSendMessage}
              className="w-12 h-12 bg-primary hover:bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 transition-all active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {["Saran investasi", "Dampak inflasi", "Cek profil saya"].map((suggestion) => (
              <button 
                key={suggestion}
                onClick={() => setInputValue(suggestion)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-surface border border-border-subtle text-[10px] font-medium text-text-muted hover:text-primary hover:border-primary transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
