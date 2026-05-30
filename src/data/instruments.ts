import { Wallet, Landmark, TrendingUp, Coins, Layers, Activity, Bitcoin } from "lucide-react";

export const instrumentsData = [
  { 
    slug: "rdpu", 
    nama: "Reksa Dana Pasar Uang",
    namaEn: "Money Market Fund",
    tipe: "Kolektif",
    tipeEn: "Collective",
    risiko: "Rendah",
    risikoEn: "Low",
    skorKesesuaian: 95, 
    icon: Wallet, 
    returnTahunan: 5,
    desc: "Tempat parkir uang terbaik. Uangmu dikelola Manajer Investasi ke deposito dan obligasi jatuh tempo < 1 tahun.",
    descEn: "The best place to park your money. Your funds are managed by Investment Managers into deposits and bonds maturing in < 1 year.",
    detail: {
      definisi: "Reksa Dana Pasar Uang (RDPU) adalah wadah investasi di mana dana Anda akan dikelola oleh Manajer Investasi profesional dan ditempatkan 100% pada instrumen pasar uang, seperti deposito bank atau obligasi (surat utang) yang jatuh temponya kurang dari satu tahun.",
      definisiEn: "Money Market Fund (MMF) is an investment vehicle where your funds are managed by professional Investment Managers and placed 100% in money market instruments, such as bank deposits or bonds (debt securities) with maturities of less than one year.",
      keuntungan: [
        "Sangat likuid (mudah dicairkan kapan saja tanpa denda).",
        "Risiko penurunan nilai sangat rendah, grafik hampir selalu naik perlahan.",
        "Imbal hasil (return) biasanya lebih tinggi dari tabungan atau deposito biasa.",
        "Bebas pajak atas imbal hasil investasi."
      ],
      keuntunganEn: [
        "Highly liquid (easy to withdraw anytime without penalty).",
        "Very low risk of value decrease, chart almost always rises slowly.",
        "Returns are usually higher than regular savings or deposits.",
        "Tax-free on investment returns."
      ],
      risiko: [
        "Return relatif lebih kecil dibandingkan instrumen saham atau kripto.",
        "Tetap ada risiko likuiditas jika terjadi penarikan massal (meskipun sangat jarang terjadi)."
      ],
      risikoEn: [
        "Returns are relatively smaller compared to stock or crypto instruments.",
        "Liquidity risk remains if there is a mass withdrawal (though very rare)."
      ],
      caraKerja: "Anda menyetor dana ke aplikasi investasi. Manajer Investasi menggabungkan uang Anda dengan ribuan investor lain, lalu menaruhnya di deposito bank-bank besar (yang menawarkan bunga lebih tinggi karena nominalnya besar). Hasil bunganya dibagikan kembali ke Anda setiap hari dalam bentuk kenaikan Nilai Aktiva Bersih (NAB).",
      caraKerjaEn: "You deposit funds into the investment application. The Investment Manager pools your money with thousands of other investors, then places it in deposits of large banks (which offer higher interest due to the large nominal). The interest results are distributed back to you daily in the form of an increase in Net Asset Value (NAV).",
      cocokUntuk: "Dana darurat, tabungan untuk tujuan jangka pendek (< 1 tahun) seperti uang sekolah, DP rumah, atau liburan.",
      cocokUntukEn: "Emergency funds, savings for short-term goals (< 1 year) such as school fees, house down payment, or vacation.",
      modalAwal: "Sangat terjangkau, mulai dari Rp 10.000.",
      modalAwalEn: "Very affordable, starting from IDR 10,000."
    }
  },
  { 
    slug: "deposito", 
    nama: "Deposito Bank Digital",
    namaEn: "Digital Bank Deposit",
    tipe: "Perbankan",
    tipeEn: "Banking",
    risiko: "Sangat Rendah",
    risikoEn: "Very Low",
    skorKesesuaian: 85, 
    icon: Landmark, 
    returnTahunan: 6,
    desc: "Simpanan berjangka dengan bunga tetap yang dijamin Lembaga Penjamin Simpanan (LPS).",
    descEn: "Time deposit with fixed interest guaranteed by the Deposit Insurance Corporation (LPS).",
    detail: {
      definisi: "Deposito adalah produk simpanan di bank di mana Anda menyetorkan sejumlah uang untuk jangka waktu tertentu (1, 3, 6, atau 12 bulan) dengan tingkat suku bunga tetap yang lebih tinggi dari tabungan biasa.",
      definisiEn: "Deposit is a bank savings product where you deposit a sum of money for a certain period (1, 3, 6, or 12 months) with a fixed interest rate that is higher than regular savings.",
      keuntungan: [
        "Sangat aman, dijamin oleh Lembaga Penjamin Simpanan (LPS) hingga Rp 2 Miliar (jika bunga sesuai ketentuan).",
        "Pasti dan terukur, Anda sudah tahu berapa keuntungan yang akan didapat pada saat jatuh tempo.",
        "Bank digital saat ini sering memberikan bunga promosi yang cukup tinggi."
      ],
      keuntunganEn: [
        "Very safe, guaranteed by the Deposit Insurance Corporation (LPS) up to IDR 2 Billion (if interest complies with regulations).",
        "Certain and measurable, you already know how much profit you will get at maturity.",
        "Digital banks currently often provide quite high promotional interest."
      ],
      risiko: [
        "Tidak likuid. Jika Anda mengambil uang sebelum jatuh tempo, biasanya akan ada denda (penalti).",
        "Bunga deposito dikenakan pajak final sebesar 20%.",
        "Bunga seringkali kalah oleh inflasi riil."
      ],
      risikoEn: [
        "Not liquid. If you withdraw money before maturity, there is usually a penalty.",
        "Deposit interest is subject to a final tax of 20%.",
        "Interest often loses to real inflation."
      ],
      caraKerja: "Anda 'mengunci' uang Anda di bank selama waktu yang disepakati. Bank menggunakan uang tersebut untuk disalurkan sebagai kredit. Sebagai imbalannya, bank memberikan bunga yang lebih tinggi kepada Anda saat jatuh tempo.",
      caraKerjaEn: "You 'lock' your money in the bank for the agreed time. The bank uses the money to be channeled as credit. In return, the bank gives you higher interest at maturity.",
      cocokUntuk: "Uang menganggur yang pasti tidak akan dipakai dalam waktu dekat, atau untuk porsi uang yang butuh jaminan keamanan 100%.",
      cocokUntukEn: "Idle money that definitely won't be used soon, or for a portion of money that needs 100% security guarantee.",
      modalAwal: "Mulai dari Rp 1.000.000 (beberapa bank digital mengizinkan mulai dari Rp 100.000).",
      modalAwalEn: "Starting from IDR 1,000,000 (some digital banks allow starting from IDR 100,000)."
    }
  },
  { 
    slug: "sbn", 
    nama: "Surat Berharga Negara (SBN)",
    namaEn: "Government Securities (SBN)",
    tipe: "Surat Utang",
    tipeEn: "Debt Securities",
    risiko: "Rendah-Sedang",
    risikoEn: "Low-Medium",
    skorKesesuaian: 80, 
    icon: Landmark, 
    returnTahunan: 6.5,
    desc: "Memberi pinjaman ke negara. Dijamin 100% oleh Undang-Undang dan bunganya dibayar tiap bulan.",
    descEn: "Provide loans to the state. 100% guaranteed by Law and interest is paid every month.",
    detail: {
      definisi: "SBN Ritel adalah surat utang yang diterbitkan oleh Pemerintah Indonesia untuk mendanai Anggaran Pendapatan dan Belanja Negara (APBN). Dengan membeli SBN, berarti Anda meminjamkan uang kepada negara.",
      definisiEn: "Retail SBN is a debt security issued by the Government of Indonesia to fund the State Budget (APBN). By buying SBN, it means you are lending money to the state.",
      keuntungan: [
        "Keamanan level tertinggi. Pembayaran pokok dan kupon (bunga) dijamin 100% oleh negara tanpa batas maksimal.",
        "Menjadi sumber passive income yang pasti karena kupon dibayarkan langsung ke rekening Anda setiap bulan.",
        "Pajak lebih rendah dari deposito (hanya 10%).",
        "Turut berkontribusi dalam pembangunan negara."
      ],
      keuntunganEn: [
        "Highest level of security. Principal and coupon (interest) payments are 100% guaranteed by the state without maximum limit.",
        "A certain source of passive income because coupons are paid directly to your account every month.",
        "Tax is lower than deposits (only 10%).",
        "Contribute to the country's development."
      ],
      risiko: [
        "Terdapat masa tunggu (holding period) di mana Anda tidak bisa menjual SBN.",
        "Risiko suku bunga untuk jenis Obligasi Negara Ritel (ORI), jika suku bunga acuan naik, harga ORI di pasar sekunder bisa turun."
      ],
      risikoEn: [
        "There is a holding period during which you cannot sell the SBN.",
        "Interest rate risk for Retail Government Bonds (ORI) type; if the benchmark interest rate rises, the price of ORI in the secondary market can fall."
      ],
      caraKerja: "Pemerintah membuka penawaran (contoh: ORI, SR, SBR, ST) beberapa kali dalam setahun. Anda mendaftar melalui Mitra Distribusi (bank/aplikasi). Anda menyetor dana, lalu setiap tanggal 10 atau 15, pemerintah akan mentransfer bunga ke rekening Anda hingga masa jatuh tempo.",
      caraKerjaEn: "The government opens offers (example: ORI, SR, SBR, ST) several times a year. You register through a Distribution Partner (bank/app). You deposit funds, then every 10th or 15th, the government will transfer interest to your account until maturity.",
      cocokUntuk: "Mencari *passive income* rutin setiap bulan dengan tingkat keamanan absolut.",
      cocokUntukEn: "Looking for regular monthly passive income with absolute security level.",
      modalAwal: "Mulai dari Rp 1.000.000.",
      modalAwalEn: "Starting from IDR 1,000,000."
    }
  },
  { 
    slug: "rdpt", 
    nama: "Reksa Dana Pendapatan Tetap",
    namaEn: "Fixed Income Fund",
    tipe: "Kolektif",
    tipeEn: "Collective",
    risiko: "Rendah-Sedang",
    risikoEn: "Low-Medium",
    skorKesesuaian: 75, 
    icon: TrendingUp, 
    returnTahunan: 8,
    desc: "Investasi mayoritas di obligasi pemerintah atau perusahaan. Cocok untuk target waktu 1-3 tahun.",
    descEn: "Majority investment in government or corporate bonds. Suitable for 1-3 year time targets.",
    detail: {
      definisi: "Reksa Dana Pendapatan Tetap (RDPT) mengalokasikan minimal 80% dari dana Anda ke efek utang (obligasi) yang diterbitkan oleh perusahaan swasta maupun pemerintah. Tujuannya adalah menghasilkan tingkat pengembalian yang stabil.",
      definisiEn: "Fixed Income Fund (FIF) allocates at least 80% of your funds to debt securities (bonds) issued by private companies or the government. The goal is to produce a stable rate of return.",
      keuntungan: [
        "Imbal hasil (return) secara historis bisa mengalahkan inflasi dan deposito.",
        "Bebas pajak atas imbal hasil.",
        "Likuid, bisa dicairkan kapan saja tanpa denda (meski pencairan butuh 1-3 hari kerja)."
      ],
      keuntunganEn: [
        "Historical returns can beat inflation and deposits.",
        "Tax-free on returns.",
        "Liquid, can be withdrawn anytime without penalty (though withdrawal takes 1-3 business days)."
      ],
      risiko: [
        "Nilai investasi bisa naik-turun (fluktuatif) dalam jangka pendek, sangat bergantung pada suku bunga acuan Bank Indonesia.",
        "Risiko gagal bayar (default) jika obligasi perusahaan yang dibeli oleh Manajer Investasi mengalami kebangkrutan."
      ],
      risikoEn: [
        "Investment value can fluctuate in the short term, highly dependent on the Bank Indonesia benchmark interest rate.",
        "Default risk if the corporate bonds purchased by the Investment Manager go bankrupt."
      ],
      caraKerja: "Sama seperti RDPU, namun dana diletakkan pada surat utang yang memiliki jatuh tempo lebih dari 1 tahun. Harga RDPT ditentukan oleh pergerakan harga obligasi di pasar sekunder.",
      caraKerjaEn: "Same as MMF, but funds are placed in debt securities with maturities of more than 1 year. The FIF price is determined by the movement of bond prices in the secondary market.",
      cocokUntuk: "Tujuan keuangan jangka menengah (1 hingga 3 tahun), seperti persiapan menikah, membeli kendaraan, atau merenovasi rumah.",
      cocokUntukEn: "Medium-term financial goals (1 to 3 years), such as marriage preparation, buying a vehicle, or renovating a house.",
      modalAwal: "Sangat terjangkau, mulai dari Rp 10.000.",
      modalAwalEn: "Very affordable, starting from IDR 10,000."
    }
  },
  { 
    slug: "emas", 
    nama: "Emas (Logam Mulia)",
    namaEn: "Gold (Precious Metal)",
    tipe: "Komoditas",
    tipeEn: "Commodity",
    risiko: "Rendah-Sedang",
    risikoEn: "Low-Medium",
    skorKesesuaian: 60, 
    icon: Coins, 
    returnTahunan: 7,
    desc: "Aset safe haven lindung nilai terhadap inflasi. Terbaik untuk investasi jangka panjang (> 5 tahun).",
    descEn: "Safe haven asset hedging against inflation. Best for long-term investment (> 5 years).",
    detail: {
      definisi: "Investasi emas fisik (batangan logam mulia seperti Antam/UBS) atau emas digital. Emas dikenal sebagai penyimpan kekayaan klasik yang nilainya cenderung bertahan melintasi berbagai krisis.",
      definisiEn: "Investment in physical gold (precious metal bars like Antam/UBS) or digital gold. Gold is known as a classic store of wealth whose value tends to hold across various crises.",
      keuntungan: [
        "Aset 'Safe Haven' yang harganya justru sering naik ketika terjadi krisis ekonomi, pandemi, atau perang global.",
        "Sangat baik dalam melindungi nilai kekayaan Anda dari inflasi ekstrem.",
        "Mudah dicairkan di mana saja (toko emas, pegadaian)."
      ],
      keuntunganEn: [
        "'Safe Haven' asset whose price often rises during economic crises, pandemics, or global wars.",
        "Excellent in protecting your wealth value from extreme inflation.",
        "Easily liquidated anywhere (gold shops, pawnshops)."
      ],
      risiko: [
        "Tidak memberikan *passive income* (tidak ada bunga/dividen tahunan).",
        "Ada selisih harga beli dan harga jual (*spread*) yang cukup besar (bisa 5-10%), sehingga Anda akan rugi jika membelinya untuk jangka pendek.",
        "Risiko kehilangan jika emas fisik disimpan sendiri."
      ],
      risikoEn: [
        "Does not provide passive income (no annual interest/dividends).",
        "There is a fairly large spread between buy and sell prices (can be 5-10%), so you will lose if buying for the short term.",
        "Risk of loss if physical gold is self-stored."
      ],
      caraKerja: "Beli dan simpan. Anda mendapatkan keuntungan hanya jika harga emas di masa depan lebih tinggi daripada harga saat Anda membelinya, dan selisihnya melebihi *spread*.",
      caraKerjaEn: "Buy and hold. You gain only if the future gold price is higher than when you bought it, and the difference exceeds the spread.",
      cocokUntuk: "Melindungi kekayaan untuk jangka sangat panjang (> 5 tahun), persiapan dana haji/pendidikan anak jauh di masa depan.",
      cocokUntukEn: "Protecting wealth for the very long term (> 5 years), preparation for pilgrimage/children's education in the far future.",
      modalAwal: "Emas fisik mulai ~Rp 1,3 Juta (1 gram), Emas digital bisa mulai dari Rp 10.000.",
      modalAwalEn: "Physical gold starts ~IDR 1.3 Million (1 gram), Digital gold can start from IDR 10,000."
    }
  },
  { 
    slug: "rds", 
    nama: "Reksa Dana Saham",
    namaEn: "Equity Fund",
    tipe: "Kolektif",
    tipeEn: "Collective",
    risiko: "Tinggi",
    risikoEn: "High",
    skorKesesuaian: 40, 
    icon: Layers, 
    returnTahunan: 12,
    desc: "Investasi otomatis ke berbagai saham perusahaan yang dikelola oleh ahlinya. Cocok untuk pemula yang ingin masuk ke saham.",
    descEn: "Automatic investment in various company stocks managed by experts. Suitable for beginners wanting to enter stocks.",
    detail: {
      definisi: "Reksa Dana Saham mengalokasikan minimal 80% dananya ke saham berbagai perusahaan yang terdaftar di Bursa Efek Indonesia. Di sini, Manajer Investasi yang bertugas menganalisis dan memilih saham mana yang akan dibeli.",
      definisiEn: "Equity Fund allocates at least 80% of its funds to stocks of various companies listed on the Indonesia Stock Exchange. Here, the Investment Manager is responsible for analyzing and choosing which stocks to buy.",
      keuntungan: [
        "Potensi keuntungan paling besar di antara jenis reksa dana lainnya dalam jangka panjang.",
        "Diversifikasi otomatis. Dengan modal kecil, Anda sudah memiliki potongan di puluhan perusahaan besar secara bersamaan.",
        "Tidak perlu pusing menganalisis laporan keuangan perusahaan sendiri."
      ],
      keuntunganEn: [
        "Highest potential profit among other types of mutual funds in the long term.",
        "Automatic diversification. With small capital, you already have a piece of dozens of large companies simultaneously.",
        "No need to worry about analyzing company financial reports yourself."
      ],
      risiko: [
        "Fluktuasi harga sangat tinggi (volatilitas). Nilai investasi Anda bisa turun drastis dalam waktu singkat saat IHSG anjlok.",
        "Tidak dijamin modal akan kembali secara utuh."
      ],
      risikoEn: [
        "Price fluctuations are very high (volatility). Your investment value can drop drastically in a short time when the JCI plunges.",
        "No guarantee that the capital will return in full."
      ],
      caraKerja: "Manajer Investasi menggunakan uang kumpulan dari investor untuk membeli saham-saham pilihan. Jika harga saham-saham tersebut naik dan memberikan dividen, Nilai Aktiva Bersih (NAB) reksa dana Anda akan ikut naik.",
      caraKerjaEn: "The Investment Manager uses pooled money from investors to buy selected stocks. If the stock prices rise and provide dividends, your mutual fund's Net Asset Value (NAV) will also rise.",
      cocokUntuk: "Tujuan jangka panjang (> 5 tahun) seperti persiapan dana pensiun. Butuh mental investor yang kuat melihat uangnya 'merah' sementara waktu.",
      cocokUntukEn: "Long-term goals (> 5 years) such as pension fund preparation. Requires strong investor mentality seeing their money 'red' for a while.",
      modalAwal: "Mulai dari Rp 10.000.",
      modalAwalEn: "Starting from IDR 10,000."
    }
  },
  { 
    slug: "saham", 
    nama: "Saham Individual",
    namaEn: "Individual Stocks",
    tipe: "Langsung",
    tipeEn: "Direct",
    risiko: "Sangat Tinggi",
    risikoEn: "Very High",
    skorKesesuaian: 20, 
    icon: Activity, 
    returnTahunan: 15,
    desc: "Membeli bukti kepemilikan sebuah perusahaan di Bursa Efek Indonesia. Potensi untung besar, namun harga sangat fluktuatif.",
    descEn: "Buying proof of ownership of a company on the Indonesia Stock Exchange. Large profit potential, but prices are highly volatile.",
    detail: {
      definisi: "Saham adalah surat bukti kepemilikan atas sebuah perusahaan. Saat Anda membeli saham BBCA (BCA) atau TLKM (Telkom), Anda secara harfiah menjadi salah satu pemilik perusahaan tersebut, betapapun kecil persentasenya.",
      definisiEn: "Stock is proof of ownership of a company. When you buy BBCA (BCA) or TLKM (Telkom) shares, you literally become one of the company's owners, however small the percentage.",
      keuntungan: [
        "Potensi *Capital Gain* (kenaikan harga jual) yang tidak terbatas.",
        "Berhak mendapatkan dividen (pembagian keuntungan perusahaan) secara berkala.",
        "Memiliki hak suara dalam Rapat Umum Pemegang Saham (RUPS)."
      ],
      keuntunganEn: [
        "Unlimited Capital Gain (increase in selling price) potential.",
        "Entitled to receive dividends (company profit distribution) periodically.",
        "Have voting rights in the General Meeting of Shareholders (GMS)."
      ],
      risiko: [
        "Sangat fluktuatif (High Risk, High Return). Harga bisa anjlok kapan saja.",
        "Jika salah memilih perusahaan (perusahaan jelek/bangkrut), nilai saham Anda bisa menjadi Rp 0 (delisting).",
        "Butuh waktu dan wawasan luas untuk membaca laporan keuangan dan kondisi makro."
      ],
      risikoEn: [
        "Highly volatile (High Risk, High Return). Prices can plunge anytime.",
        "If choosing the wrong company (bad/bankrupt company), your stock value can become IDR 0 (delisting).",
        "Requires time and broad insights to read financial reports and macro conditions."
      ],
      caraKerja: "Anda membuka rekening saham (RDN) di perusahaan sekuritas. Kemudian Anda bertransaksi mandiri membeli saham perusahaan yang ada di bursa menggunakan aplikasi trading.",
      caraKerjaEn: "You open a stock account (RDN) at a securities company. Then you independently trade to buy company stocks on the exchange using a trading application.",
      cocokUntuk: "Investor berpengalaman yang memiliki waktu untuk menganalisa, serta memiliki mental baja menghadapi gejolak pasar.",
      cocokUntukEn: "Experienced investors who have time to analyze, and have iron nerves facing market fluctuations.",
      modalAwal: "Mulai dari Rp 100.000 (minimal pembelian 1 lot = 100 lembar saham).",
      modalAwalEn: "Starting from IDR 100,000 (minimum purchase of 1 lot = 100 shares)."
    }
  },
  { 
    slug: "kripto", 
    nama: "Aset Kripto",
    namaEn: "Crypto Assets",
    tipe: "Aset Digital",
    tipeEn: "Digital Assets",
    risiko: "Sangat Tinggi",
    risikoEn: "Very High",
    skorKesesuaian: 5, 
    icon: Bitcoin, 
    returnTahunan: 30,
    desc: "Aset digital tanpa perantara bank. Sangat berisiko dan spekulatif. Hindari jika dana darurat Anda belum terpenuhi.",
    descEn: "Digital assets without bank intermediaries. Highly risky and speculative. Avoid if your emergency fund is not yet fulfilled.",
    detail: {
      definisi: "Cryptocurrency (seperti Bitcoin, Ethereum) adalah aset digital terdesentralisasi yang diamankan oleh kriptografi pada jaringan teknologi blockchain. Pergerakan harganya 100% ditentukan oleh murni suplai dan permintaan (supply and demand) tanpa otoritas pusat.",
      definisiEn: "Cryptocurrency (such as Bitcoin, Ethereum) is a decentralized digital asset secured by cryptography on a blockchain technology network. Its price movement is 100% determined by pure supply and demand without a central authority.",
      keuntungan: [
        "Pasar buka 24/7 (24 jam sehari, 7 hari seminggu).",
        "Keuntungan sangat masif (bisa ratusan hingga ribuan persen) pada momen siklus *bull market* tertentu.",
        "Akses global dan tidak terbatas geografi."
      ],
      keuntunganEn: [
        "Market open 24/7 (24 hours a day, 7 days a week).",
        "Very massive gains (can be hundreds to thousands of percent) during certain bull market cycles.",
        "Global access and no geographical limits."
      ],
      risiko: [
        "Volatilitas ekstrem. Harga bisa turun 50% hanya dalam satu hari.",
        "Banyak koin baru (altcoin/memecoin) yang tidak memiliki nilai fundamental (*scam*).",
        "Risiko diretas (*hacked*) jika aset disimpan di bursa (*exchange*) yang tidak kredibel."
      ],
      risikoEn: [
        "Extreme volatility. Prices can drop 50% in just one day.",
        "Many new coins (altcoins/memecoins) have no fundamental value (scam).",
        "Risk of being hacked if assets are stored in non-credible exchanges."
      ],
      caraKerja: "Anda membuat akun di *crypto exchange* lokal (seperti Indodax, Tokocrypto), menyetor Rupiah, lalu membeli Bitcoin atau aset lainnya layaknya membeli saham.",
      caraKerjaEn: "You create an account on a local crypto exchange (like Indodax, Tokocrypto), deposit Rupiah, then buy Bitcoin or other assets like buying stocks.",
      cocokUntuk: "Investor agresif yang siap kehilangan *seluruh* modal investasinya. Porsinya disarankan tidak lebih dari 5-10% total kekayaan.",
      cocokUntukEn: "Aggressive investors ready to lose their *entire* investment capital. The portion is recommended not to be more than 5-10% of total wealth.",
      modalAwal: "Mulai dari Rp 11.000.",
      modalAwalEn: "Starting from IDR 11,000."
    }
  }
];

