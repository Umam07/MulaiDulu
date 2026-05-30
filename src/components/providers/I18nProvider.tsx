"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "id" | "en";

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const dictionaries = {
  id: {
    "sidebar.mainMenu": "Menu Utama",
    "sidebar.overview": "Overview",
    "sidebar.radar": "Radar Ekonomi",
    "sidebar.profil": "Profil Investor",
    "sidebar.ensiklopedia": "Ensiklopedia",
    "sidebar.simulator": "Simulator",
    "sidebar.manajemen": "Manajemen Keuangan",
    "sidebar.account": "Akun",
    "sidebar.settings": "Pengaturan",
    "sidebar.logout": "Keluar",
    "theme.light": "Mode Terang",
    "theme.dark": "Mode Gelap",
    "lang.id": "Bahasa Indonesia",
    "lang.en": "Bahasa Inggris",
    "radar.title": "Radar Ekonomi",
    "radar.subtitle": "Pantau kondisi makroekonomi domestik dan global beserta maknanya untuk investasi Anda.",
    "radar.ai.badge": "AI Insight Minggu Ini",
    "radar.macro.title": "Indikator Makro Domestik",
    "radar.global.title": "Geopolitik & Global",
    "radar.news.title": "Berita Terpilih",
    "ensiklopedia.title": "Ensiklopedia Instrumen",
    "ensiklopedia.subtitle": "Pelajari berbagai pilihan instrumen investasi. Skor kesesuaian dihitung otomatis berdasarkan profil Anda.",
    "ensiklopedia.banner.title": "Pahami Dulu, Baru Investasi",
    "ensiklopedia.banner.desc": "Jangan pernah memasukkan uang Anda ke instrumen yang cara kerjanya tidak Anda mengerti. MulaiDulu merangkum cara kerja, risiko, dan potensi keuntungan dengan bahasa awam yang mudah dimengerti.",
    "ensiklopedia.search.placeholder": "Cari instrumen (contoh: Reksa Dana)...",
    "ensiklopedia.empty": "Instrumen tidak ditemukan",
    "ensiklopedia.empty.desc": "Coba gunakan kata kunci atau kategori lain.",
    "ensiklopedia.back": "Kembali ke Ensiklopedia",
    "ensiklopedia.risk": "Tingkat Risiko",
    "ensiklopedia.return": "Imbal Hasil",
    "ensiklopedia.detail.whatis": "Apa itu {name}?",
    "ensiklopedia.detail.growth": "Potensi Pertumbuhan",
    "ensiklopedia.detail.illustration": "Ilustrasi Investasi 10 Juta",
    "ensiklopedia.detail.graphDesc": "*Grafik di atas adalah ilustrasi pertumbuhan modal 10 Juta dalam 5 tahun dengan imbal hasil {rate}%/tahun.",
    "ensiklopedia.detail.pros": "Keuntungan",
    "ensiklopedia.detail.cons": "Risiko",
    "ensiklopedia.detail.suitable": "Cocok Untuk",
    "ensiklopedia.detail.howitworks": "Cara Kerja",
    "ensiklopedia.detail.initialCapital": "Estimasi Modal Awal",
    "ensiklopedia.detail.simulate": "Simulasikan Investasi Ini",
    "ensiklopedia.detail.learnMore": "Pelajari Detail",
    "ensiklopedia.category.all": "Semua",
    "ensiklopedia.filter": "Filter",
    "ensiklopedia.risk.label": "Risiko",
    "nav.features": "Fitur",
    "nav.howitworks": "Cara Kerja",
    "nav.encyclopedia": "Ensiklopedia",
    "nav.login": "Masuk",
    "nav.register": "Daftar",
    "nav.start": "Mulai Sekarang",
    "hero.badge": "Platform edukasi finansial AI pertama di Indonesia",
    "hero.title1": "Financial Intelligence untuk",
    "hero.title2": "Investor Pemula Indonesia",
    "hero.desc": "Orang awam tidak butuh lebih banyak data — mereka butuh konteks. MulaiDulu menerjemahkan kompleksitas geopolitik dan ekonomi menjadi panduan investasi yang bisa langsung ditindaklanjuti.",
    "hero.cta.primary": "Mulai Profiling Gratis",
    "hero.cta.secondary": "Lihat Demo",
    "features.title": "Kenapa MulaiDulu Beda?",
    "features.desc": "Bukan sekadar kalkulator investasi biasa. Kami menggabungkan AI dengan data makroekonomi untuk memberikan saran yang paling relevan.",
    "features.radar.title": "Radar Ekonomi Real-time",
    "features.radar.desc": "Pantau BI Rate, inflasi, dan geopolitik global yang sudah diterjemahkan maknanya untuk portofolio Anda oleh AI.",
    "features.profile.title": "Profil Investor Personal",
    "features.profile.desc": "Bukan sekadar label agresif atau konservatif. Dapatkan persona lengkap berdasarkan kondisi keuangan dan psikologi Anda.",
    "features.simulator.title": "Simulator Skenario AI",
    "features.simulator.desc": "Simulasikan tujuan keuangan Anda dengan variabel ekonomi nyata dan dapatkan narasi panduan langkah demi langkah.",
    "footer.disclaimer": "⚠️ MulaiDulu adalah platform edukasi keuangan. Bukan saran investasi resmi.",
    "footer.copyright": "© 2025 MulaiDulu. Google Juara Vibe Coding 2025.",
    "stats.users": "10rb+ Pengguna Aktif",
    "stats.accuracy": "98% Akurasi Prediksi AI",
    "stats.rating": "4.9/5 Rating Kepuasan",
    "how.title": "3 Langkah Mulai Investasi Pintar",
    "how.step1.title": "Profiling AI",
    "how.step1.desc": "Jawab beberapa pertanyaan untuk mengenali karakter psikologi keuangan Anda.",
    "how.step2.title": "Analisis Radar",
    "how.step2.desc": "AI kami memetakan instrumen yang paling pas dengan kondisi ekonomi saat ini.",
    "how.step3.title": "Eksekusi Panduan",
    "how.step3.desc": "Dapatkan narasi langkah demi langkah untuk mulai menaruh modal pertama Anda.",
    "testimonials.title": "Apa Kata Mereka?",
    "testimonials.1.text": "Dulu saya bingung mau mulai dari mana. Lewat MulaiDulu, saya jadi paham korelasi inflasi dengan pilihan reksa dana saya.",
    "testimonials.1.author": "Andi, Karyawan Swasta",
    "testimonials.2.text": "Simulasinya sangat membantu! Saya bisa melihat bagaimana gejolak geopolitik bisa mempengaruhi tabungan masa depan saya.",
    "testimonials.2.author": "Siti, Mahasiswi",
  },
  en: {
    "sidebar.mainMenu": "Main Menu",
    "sidebar.overview": "Overview",
    "sidebar.radar": "Economic Radar",
    "sidebar.profil": "Investor Profile",
    "sidebar.ensiklopedia": "Encyclopedia",
    "sidebar.simulator": "Simulator",
    "sidebar.manajemen": "Financial Management",
    "sidebar.account": "Account",
    "sidebar.settings": "Settings",
    "sidebar.logout": "Logout",
    "theme.light": "Light Mode",
    "theme.dark": "Dark Mode",
    "lang.id": "Indonesian",
    "lang.en": "English",
    "radar.title": "Economic Radar",
    "radar.subtitle": "Monitor domestic and global macroeconomic conditions and their meaning for your investment.",
    "radar.ai.badge": "AI Insight This Week",
    "radar.macro.title": "Domestic Macro Indicators",
    "radar.global.title": "Geopolitics & Global",
    "radar.news.title": "Selected News",
    "ensiklopedia.title": "Instrument Encyclopedia",
    "ensiklopedia.subtitle": "Learn about various investment instrument options. Suitability score is automatically calculated based on your profile.",
    "ensiklopedia.banner.title": "Understand First, Invest Later",
    "ensiklopedia.banner.desc": "Never put your money into instruments whose workings you don't understand. MulaiDulu summarizes how they work, risks, and potential returns in simple language that's easy to understand.",
    "ensiklopedia.search.placeholder": "Search instruments (e.g., Mutual Funds)...",
    "ensiklopedia.empty": "Instrument not found",
    "ensiklopedia.empty.desc": "Try using other keywords or categories.",
    "ensiklopedia.back": "Back to Encyclopedia",
    "ensiklopedia.risk": "Risk Level",
    "ensiklopedia.return": "Annual Return",
    "ensiklopedia.detail.whatis": "What is {name}?",
    "ensiklopedia.detail.growth": "Growth Potential",
    "ensiklopedia.detail.illustration": "10 Million Investment Illustration",
    "ensiklopedia.detail.graphDesc": "*The chart above is an illustration of 10 Million capital growth in 5 years with {rate}%/year return.",
    "ensiklopedia.detail.pros": "Advantages",
    "ensiklopedia.detail.cons": "Risks",
    "ensiklopedia.detail.suitable": "Suitable For",
    "ensiklopedia.detail.howitworks": "How it Works",
    "ensiklopedia.detail.initialCapital": "Estimated Initial Capital",
    "ensiklopedia.detail.simulate": "Simulate This Investment",
    "ensiklopedia.detail.learnMore": "Learn Details",
    "ensiklopedia.category.all": "All",
    "ensiklopedia.filter": "Filters",
    "ensiklopedia.risk.label": "Risk",
    "nav.features": "Features",
    "nav.howitworks": "How it Works",
    "nav.encyclopedia": "Encyclopedia",
    "nav.login": "Login",
    "nav.register": "Register",
    "nav.start": "Start Now",
    "hero.badge": "Indonesia's first AI financial education platform",
    "hero.title1": "Financial Intelligence for",
    "hero.title2": "Indonesian Beginner Investors",
    "hero.desc": "Laypeople don't need more data — they need context. MulaiDulu translates geopolitical and economic complexity into actionable investment guidance.",
    "hero.cta.primary": "Start Free Profiling",
    "hero.cta.secondary": "View Demo",
    "features.title": "Why is MulaiDulu Different?",
    "features.desc": "Not just an ordinary investment calculator. We combine AI with macroeconomic data to provide the most relevant advice.",
    "features.radar.title": "Real-time Economic Radar",
    "features.radar.desc": "Monitor BI Rate, inflation, and global geopolitics that AI has translated for your portfolio.",
    "features.profile.title": "Personal Investor Profile",
    "features.profile.desc": "Not just an aggressive or conservative label. Get a complete persona based on your financial condition and psychology.",
    "features.simulator.title": "AI Scenario Simulator",
    "features.simulator.desc": "Simulate your financial goals with real economic variables and get step-by-step guidance narratives.",
    "footer.disclaimer": "⚠️ MulaiDulu is a financial education platform. Not official investment advice.",
    "footer.copyright": "© 2025 MulaiDulu. Google Juara Vibe Coding 2025.",
    "stats.users": "10k+ Active Users",
    "stats.accuracy": "98% AI Prediction Accuracy",
    "stats.rating": "4.9/5 Satisfaction Rating",
    "how.title": "3 Steps to Start Smart Investing",
    "how.step1.title": "AI Profiling",
    "how.step1.desc": "Answer a few questions to identify your financial psychological character.",
    "how.step2.title": "Radar Analysis",
    "how.step2.desc": "Our AI maps the most suitable instruments with current economic conditions.",
    "how.step3.title": "Execute Guidance",
    "how.step3.desc": "Get step-by-step narratives to start placing your first capital.",
    "testimonials.title": "What They Say",
    "testimonials.1.text": "I used to be confused about where to start. Through MulaiDulu, I understand the correlation between inflation and my mutual fund choices.",
    "testimonials.1.author": "Andi, Private Employee",
    "testimonials.2.text": "The simulation is very helpful! I can see how geopolitical turmoil can affect my future savings.",
    "testimonials.2.author": "Siti, College Student",
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("id");

  const t = (key: string) => {
    // @ts-ignore
    return dictionaries[lang][key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
