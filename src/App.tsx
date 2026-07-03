import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Check, 
  HelpCircle, 
  ArrowRight, 
  Users, 
  ShieldCheck, 
  Clock, 
  TrendingDown, 
  Menu, 
  X, 
  ChevronDown, 
  HardHat, 
  Hammer, 
  Coins, 
  Calendar, 
  FileText, 
  Award,
  AlertTriangle,
  Sparkles
} from "lucide-react";
import InteractiveForm from "./components/InteractiveForm";
import RiskCard from "./components/RiskCard";

// Generated image asset paths
const HERO_IMAGE = "/src/assets/images/hero_bungalow_1783064863027.jpg";
const DISCUSSION_IMAGE = "/src/assets/images/site_discussion_1783064878975.jpg";
const CONSTRUCTION_IMAGE = "/src/assets/images/construction_site_1783064894123.jpg";

// FAQ Data
const FAQ_DATA = [
  {
    q: "Adakah Rakan Bina ini kontraktor utama (main contractor)?",
    a: "Bukan. Kami bukan kontraktor dan kami tidak mengambil untung atas 'mark-up' bahan binaan atau sub-con. Kami bertindak sebagai wakil/rakan pengurusan peribadi anda. Anda membayar upah terus kepada tukang dan membeli bahan binaan terus daripada pembekal dengan harga rundingan terbaik kami. Ini membolehkan anda menjimatkan margin keuntungan kontraktor utama (sekitar 20%-30%)."
  },
  {
    q: "Bagaimanakah sistem pembayaran Rakan Bina berfungsi?",
    a: "Anda hanya membayar yuran pengurusan yang tetap dan telus (fixed management fee) kepada Rakan Bina berdasarkan fasa kerja yang diselesaikan. Semua kos bahan binaan dan upah tukang dibayar terus oleh anda mengikut progress claim sebenar. Tiada kos tersembunyi."
  },
  {
    q: "Saya sangat sibuk bekerja, berapa kali saya perlu datang ke tapak?",
    a: "Hampir tidak perlu! Kami menyediakan laporan kemajuan kerja (progress report) yang lengkap berserta gambar dan video terus ke WhatsApp anda setiap hari. Anda hanya perlu datang ke tapak sekiranya mahu melawat atau apabila perlu membuat keputusan reka bentuk yang penting."
  },
  {
    q: "Adakah Rakan Bina membantu dari fasa pelan dan kelulusan?",
    a: "Ya. Rakan Bina bekerjasama dengan barisan arkitek, jurutera (C&S), dan pelukis pelan berdaftar untuk membantu anda mendapatkan kelulusan pelan dari Pihak Berkuasa Tempatan (PBT) sebelum kerja pembinaan dimulakan."
  },
  {
    q: "Bagaimana jika tukang buat kerja secara cincai?",
    a: "Kami mempunyai Standard Operating Procedure (SOP) pemeriksaan kualiti yang ketat di setiap fasa (contohnya sebelum konkrit dituang). Sekiranya kerja tidak mengikut spesifikasi, kami akan mengarahkan tukang membetulkannya serta-merta sebelum pembayaran fasa tersebut diluluskan oleh anda."
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleWhatsAppClick = (source: string) => {
    const phoneNumber = "60126717472";
    const text = `Salam Rakan Bina, saya melayari landing page anda (${source}) dan ingin bertanya tentang perkhidmatan pengurusan bina rumah atas tanah sendiri. Sila bantu saya.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  // 3 Risk Stories for Section 5
  const riskStories = [
    {
      id: 1,
      title: "Tukang Hilang Lepas Terima Duit Deposit",
      victimName: "Kisah Benar Encik Azman (Kajang)",
      story: "Encik Azman membayar RM40,000 sebagai deposit kepada tukang yang disyorkan oleh rakannya. Selepas menaikkan tiang dan dinding bata separuh jalan, tukang mula culas datang ke tapak dengan pelbagai alasan. Masuk bulan ketiga, nombor telefon disekat dan tukang terus melarikan diri. Kerja terbengkalai begitu sahaja. Rupa-rupanya, duit deposit tersebut digunakan untuk pusing modal di tapak projek orang lain.",
      lossEstimate: "RM25,000 - RM45,000",
      solution: "Rakan Bina menapis tukang melalui sistem penilaian ketat, menggunakan kontrak kerja fasa demi fasa (Milestone Agreement), dan pembayaran hanya dilepaskan selepas kerja fasa tersebut disahkan berkualiti di tapak.",
      impactList: [
        "Saringan rekod prestasi tukang sebelum dilantik",
        "Kontrak kerja telus berasaskan pencapaian fizikal",
        "Duit disimpan selamat oleh anda, tiada deposit besar pukal"
      ]
    },
    {
      id: 2,
      title: "Salah Tempah Gred Besi & Pembaziran Simen",
      victimName: "Kisah Benar Puan Sarah (Gombak)",
      story: "Puan Sarah mahu mengurus sendiri belian bahan kononnya untuk jimat kos. Disebabkan tiada ilmu kejuruteraan, dia tersalah menempah gred besi tapak yang tidak diluluskan oleh majlis perbandaran. Pada masa yang sama, dia menempah 200 beg simen sekaligus. Disebabkan tiada stor simpanan yang betul di tapak, separuh daripada simen tersebut mengeras akibat terkena hujan lebat. Pembekal runcit juga mengenakan caj pengangkutan yang sangat mahal.",
      lossEstimate: "RM12,000 - RM20,000",
      solution: "Rakan Bina merancang Bill of Quantities (BQ), menguruskan jadual penghantaran bahan secara Just-In-Time mengikut keperluan tapak, serta menggunakan akaun harga pukal pembekal (corporate rates) kami untuk menjimatkan kos anda.",
      impactList: [
        "Pesanan bahan mengikut keperluan fasa pembinaan sahaja",
        "Akses kepada harga pembekal borong (bukan harga runcit)",
        "Spesifikasi bahan disemak teliti sebelum pesanan dibuat"
      ]
    },
    {
      id: 3,
      title: "Projek 'Sangkut' Berbulan-bulan Salah Atur Jadual",
      victimName: "Kisah Benar Encik Khairul (Bangi)",
      story: "Sebagai seorang penjawat awam yang sibuk, Encik Khairul cuba menyusun kerja tapak pada hujung minggu. Struktur tiang konkrit sudah siap, namun tapak terbiar 2 bulan kerana dia lambat menempah lori pasir dan tukang paip lambat masuk sebelum lantai disimen. Tukang plaster yang asalnya bersetuju akhirnya merajuk dan mengambil projek di tempat lain. Kelewatan ini memaksa Encik Khairul terus membayar sewa rumah lamanya lebih lama daripada bajet asal.",
      lossEstimate: "RM8,000 - RM15,000",
      solution: "Rakan Bina menyediakan Critical Path Method (CPM) - jadual rujukan kerja harian yang tersusun rapi. Kami menyelaraskan ketibaan sub-kontraktor paip, elektrik, dan struktur dengan lancar tanpa ada hari kosong di tapak.",
      impactList: [
        "Penyediaan jadual kerja CPM bertaraf profesional",
        "Penyelarasan sub-kon secara bertindih untuk mempercepatkan siap",
        "Laporan harian ke telefon anda supaya kemajuan dipantau rapi"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FAFC] text-slate-800">
      
      {/* 1. STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo and Tagline group */}
            <div className="flex items-center gap-3">
              <a href="#" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#0F172A] rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white rotate-45"></div>
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-extrabold text-lg text-[#0F172A] tracking-tight leading-none">RAKAN BINA</span>
                  <span className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-1">Urus Pembinaan Rumah</span>
                </div>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
              <a href="#masalah" className="hover:text-[#0F172A] transition-colors">Masalah Utama</a>
              <a href="#penyelesaian" className="hover:text-[#0F172A] transition-colors">Penyelesaian</a>
              <a href="#manfaat" className="hover:text-[#0F172A] transition-colors">Kenapa Kami</a>
              <a href="#risiko" className="hover:text-[#0F172A] transition-colors">Risiko Urus Sendiri</a>
              <a href="#faq" className="hover:text-[#0F172A] transition-colors">Soalan Lazim (FAQ)</a>
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <a 
                href="#interactive-consultation" 
                className="text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-full transition-all"
              >
                Mula Penilaian
              </a>
              <button 
                onClick={() => handleWhatsAppClick("Header CTA")}
                className="px-5 py-2.5 bg-[#FF6B35] text-white text-xs font-bold rounded-full hover:bg-[#E85A2A] transition-colors"
              >
                Hubungi Sekarang
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900 p-2 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Flyout Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                <a 
                  href="#masalah" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Masalah Utama
                </a>
                <a 
                  href="#penyelesaian" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Penyelesaian Kami
                </a>
                <a 
                  href="#manfaat" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Kenapa Rakan Bina
                </a>
                <a 
                  href="#risiko" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Risiko Urus Sendiri
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Soalan Lazim (FAQ)
                </a>
                
                <div className="pt-4 flex flex-col gap-2.5 border-t border-slate-100">
                  <a 
                    href="#interactive-consultation" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 text-sm font-bold text-slate-700 bg-slate-100 rounded-xl"
                  >
                    Mula Penilaian Projek
                  </a>
                  <button 
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleWhatsAppClick("Mobile Header Menu");
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-green-500 rounded-xl"
                  >
                    <Phone className="w-4 h-4 fill-current" /> WhatsApp Rakan Bina
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>


      {/* 2. HERO SECTION */}
      <section className="bg-[#F8FAFC] py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Hero Left: Large Bento Card (USP) */}
            <div className="lg:col-span-7 bg-[#0F172A] rounded-3xl p-8 sm:p-10 flex flex-col justify-center relative overflow-hidden text-white shadow-xl border border-slate-800">
              <div className="absolute inset-0 z-0 opacity-15">
                <img 
                  src={HERO_IMAGE} 
                  alt="Modern Bungalow Background" 
                  className="w-full h-full object-cover filter grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 space-y-6">
                <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-bold rounded-full tracking-wider uppercase">
                  Pakar Pengurusan Pembinaan
                </span>
                
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-white">
                  Nak Bina Rumah Atas Tanah Sendiri?
                </h1>
                
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  Jimat kos tanpa main contractor, tapi tak ada masa nak urus semua? <span className="text-white font-semibold">Jangan urus seorang diri.</span>
                </p>

                {/* Unique Positioning Box */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left space-y-2.5">
                  <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <HardHat className="w-4 h-4 text-[#FF6B35]" /> PENETAPAN POSISI UTAMA KAMI
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300">
                    <strong className="text-white">Kami bukan kontraktor. Kami bukan perunding teknikal.</strong> Kami ialah <span className="text-[#FF6B35] font-bold">Rakan Bina</span> kepada pemilik tanah yang ingin membina rumah atas tanah sendiri. 
                  </p>
                  <p className="text-xs text-slate-400 border-t border-white/10 pt-2 font-medium">
                    Kami urus keseluruhan pembinaan rumah anda dari mula hingga siap. <span className="text-white">Anda buat keputusan penting, kami urus pelaksanaan.</span>
                  </p>
                </div>

                {/* Bullet Points */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-left text-xs text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF6B35] shrink-0" />
                    <span>Cari & Tapisan Tukang</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF6B35] shrink-0" />
                    <span>Urus Belian Bahan</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF6B35] shrink-0" />
                    <span>Pantau Kerja Tapak</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF6B35] shrink-0" />
                    <span>Runding Harga Borong</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF6B35] shrink-0" />
                    <span>Kawal Bajet & BQ</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#FF6B35] shrink-0" />
                    <span>Laporan Harian WhatsApp</span>
                  </div>
                </div>

                {/* Dual Buttons */}
                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <a 
                    href="#interactive-consultation"
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-[#FF6B35] rounded-2xl font-bold text-base hover:scale-105 transition-transform text-white shadow-lg shadow-orange-500/10"
                  >
                    <span>Konsultasi Percuma</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <div className="flex items-center justify-center gap-3 px-6 py-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Online Sekarang</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right: Interactive Quiz (Bento Box) */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
              <InteractiveForm />
            </div>

          </div>
        </div>
      </section>


      {/* 3. CUSTOMER PROBLEMS (MASALAH PELANGGAN) */}
      <section id="masalah" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="bg-red-50 text-red-600 px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-red-100">
              Urus Sendiri Memang Penat & Berisiko
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight leading-tight">
              Sakit Kepala Bila Mula Bina Rumah Sendiri Tanpa Bantuan Pakar?
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Membina rumah impian sepatutnya menjadi momen gembira dalam hidup anda. Namun, tanpa bimbingan dan pengurusan tersusun, ramai pemilik tanah terjebak ke dalam kitaran stres harian ini:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Prob 1 */}
            <div className="bg-red-50/40 rounded-3xl p-6 sm:p-8 border border-red-100/80 flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center font-bold text-lg border border-red-100">
                  1
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Tak Tahu Cari Tukang Bagus
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  Banyak tukang yang tawarkan harga murah di luar sana. Tetapi selepas dibayar deposit, kualiti kerja cincai atau lebih parah lagi - tukang menghilangkan diri dan mendiamkan diri!
                </p>
              </div>
              <div className="text-[11px] text-red-500 font-semibold font-mono mt-4 pt-3 border-t border-red-100">
                Punca utama rumah terbengkalai
              </div>
            </div>

            {/* Prob 2 */}
            <div className="bg-orange-50/40 rounded-3xl p-6 sm:p-8 border border-orange-100/80 flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center font-bold text-lg border border-orange-100">
                  2
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Susah Runding Harga Bahan
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  Sebagai pembeli runcit individu, kedai hardware akan mengenakan harga runcit yang sangat tinggi kepada anda. Anda tiada 'bargaining power' untuk mendapatkan diskaun korporat atau harga pukal.
                </p>
              </div>
              <div className="text-[11px] text-orange-500 font-semibold font-mono mt-4 pt-3 border-t border-orange-100">
                Mengakibatkan kos lari bajet
              </div>
            </div>

            {/* Prob 3 */}
            <div className="bg-amber-50/40 rounded-3xl p-6 sm:p-8 border border-amber-100/80 flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center font-bold text-lg border border-amber-100">
                  3
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Tiada Masa Melawat & Pantau Tapak
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  Anda sibuk bekerja dari pagi hingga petang. Anda tidak sempat melawat tapak setiap hari. Tukang pula membuat kerja sesuka hati tanpa dipantau, menyebabkan salah pasang dan silap struktur yang kritikal.
                </p>
              </div>
              <div className="text-[11px] text-amber-500 font-semibold font-mono mt-4 pt-3 border-t border-amber-100">
                Kualiti kerja terjejas teruk
              </div>
            </div>

            {/* Prob 4 */}
            <div className="bg-rose-50/40 rounded-3xl p-6 sm:p-8 border border-rose-100/80 flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center font-bold text-lg border border-rose-100">
                  4
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Buta Teknikal: Tak Tahu Kerja Betul / Salah
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  Adakah besi tapak diikat betul? Adakah gred konkrit yang dihantar mengikut spesifikasi pelan arkitek? Sekiranya tidak tahu membaca pelan kejuruteraan, anda mudah diperdayakan oleh pekerja di tapak.
                </p>
              </div>
              <div className="text-[11px] text-rose-500 font-semibold font-mono mt-4 pt-3 border-t border-rose-100">
                Menimbulkan masalah retak di kemudian hari
              </div>
            </div>

            {/* Prob 5 */}
            <div className="bg-slate-100/50 rounded-3xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center font-bold text-lg border border-slate-200">
                  5
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Makan Banyak Masa & Tenaga
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  Hujung minggu anda habis dihabiskan ke kedai hardware, mencari lori pasir, melayan call pekerja, dan menyelesaikan pergaduhan sempadan tanah. Anda langsung tiada rehat dan keluarga terabai.
                </p>
              </div>
              <div className="text-[11px] text-slate-500 font-semibold font-mono mt-4 pt-3 border-t border-slate-200">
                Keletihan mental dan fizikal yang ekstrem
              </div>
            </div>

            {/* Emotion Hook CTA block */}
            <div className="bg-[#FF6B35]/10 rounded-3xl p-6 sm:p-8 border border-[#FF6B35]/20 flex flex-col justify-between text-center items-center">
              <div className="my-auto space-y-3 py-4">
                <div className="w-10 h-10 bg-[#FF6B35] text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  ⚠️
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Semua ini sangat meletihkan!
                </h3>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed font-sans">
                  Jangan biarkan impian membina banglo sendiri menjadi mimpi ngeri yang memakan wang simpanan hidup anda.
                </p>
              </div>
              <a 
                href="#interactive-consultation"
                className="w-full text-center py-3 bg-[#FF6B35] hover:bg-[#E85A2A] text-white font-bold text-xs rounded-xl transition-all shadow-sm shadow-orange-500/10 cursor-pointer"
              >
                Cari Jalan Penyelesaian
              </a>
            </div>

          </div>

          {/* Image Callout to emphasize issues */}
          <div className="mt-16 bg-[#0F172A] rounded-3xl overflow-hidden shadow-xl grid lg:grid-cols-12 items-center border border-slate-800">
            <div className="lg:col-span-5 h-64 lg:h-full min-h-[300px]">
              <img 
                src={CONSTRUCTION_IMAGE} 
                alt="Active Construction Site in Malaysia" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-5 text-white">
              <div className="inline-block px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-red-500/30">
                Fakta Risiko Industri Binaan
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl tracking-tight leading-tight">
                Kerugian RM10k - RM50k Akibat Salah Urus Tukang & Bahan
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                Ramai yang menyangka urus sendiri (owner-builder) itu mudah hanya dengan melantik tukang asing secara harian. Hakikatnya, pengurusan bahan, kawalan kualiti, keselamatan tapak dan koordinasi teknikal memerlukan kemahiran pengurusan projek yang bertauliah. 
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  onClick={() => handleWhatsAppClick("Construction Fact Callout")}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold text-white bg-[#25D366] hover:bg-emerald-600 rounded-xl transition-all cursor-pointer"
                >
                  <Phone className="w-4 h-4 fill-current" /> Tanya Pakar Sekarang
                </button>
                <div className="text-xs text-slate-400 flex items-center justify-center sm:justify-start">
                  *Khidmat nasihat awal percuma 100% tanpa komitmen.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* 4. OUR SOLUTION (PENYELAIAN KAMI) */}
      <section id="penyelesaian" className="py-20 bg-white relative overflow-hidden">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Solution Left: Large Dark Bento Card */}
            <div className="lg:col-span-7 bg-[#0F172A] rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden text-white shadow-xl border border-slate-800">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
              
              <div className="space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full text-xs font-mono font-semibold tracking-wider border border-orange-500/20">
                  PENYELIDIKAN & PENYELESAIAN UTAMA
                </div>
                
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight text-white">
                  Kami Urus Semua Untuk Anda — Dari Kosong Hingga Rumah Siap
                </h2>
                
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                  Bersama <span className="text-[#FF6B35] font-bold">Rakan Bina</span>, anda mengekalkan kuasa penuh untuk membuat keputusan besar, manakala kami menguruskan kerja-kerja remeh dan teknikal di tapak setiap hari.
                </p>

                {/* The Checklist */}
                <div className="space-y-4 pt-4">
                  
                  {/* Item 1 */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 border border-[#FF6B35]/20 flex items-center justify-center text-orange-400 shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-100">1. Saringan & Pencarian Tukang Terbaik</h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-0.5 font-sans">
                        Kami menapis dan melantik tukang yang berpengalaman berdasarkan portfolio sebenar yang telah kami audit. Tiada lagi isu tukang amatur atau lari tapak.
                      </p>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 border border-[#FF6B35]/20 flex items-center justify-center text-orange-400 shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-100">2. Pembelian & Rundingan Bahan Binaan</h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-0.5 font-sans">
                        Kami tolong semak bil kuantiti (BQ), berunding harga terus dengan kilang pembekal borong bagi mendapatkan harga korporat terbaik untuk anda.
                      </p>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 border border-[#FF6B35]/20 flex items-center justify-center text-orange-400 shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-100">3. Penyusunan Jadual Kerja di Tapak</h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-0.5 font-sans">
                        Kami susun giliran pekerja struktur, paip, elektrik dan kemasan secara bertindih untuk memastikan projek siap lebih cepat dan lancar tanpa bazir hari.
                      </p>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 border border-[#FF6B35]/20 flex items-center justify-center text-orange-400 shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-100">4. Pemantauan & Kawalan Kos Berkala</h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-0.5 font-sans">
                        Setiap resit, belian dan tuntutan upah akan diperiksa ketat. Kami memastikan tiada lebihan bayaran dibuat kepada tukang melampaui kerja fizikal di tapak.
                      </p>
                    </div>
                  </div>

                  {/* Item 5 */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 border border-[#FF6B35]/20 flex items-center justify-center text-orange-400 shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-100">5. Penyelesaian Masalah Harian di Tapak</h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-0.5 font-sans">
                        Sama ada isu cuaca, kelewatan lori, salah faham sempadan, atau pembetulan bata, pengurus tapak kami menyelesaikan masalah tersebut segera secara profesional.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* End Quote */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-xs sm:text-sm text-slate-300 italic font-sans mt-8 relative z-10">
                "Anda hanya perlu fokus membuat keputusan penting (seperti warna cat, reka bentuk jubin atau jenis pintu). Kami menguruskan keseluruhan pelaksanaan teknikal yang merumitkan di tapak."
              </div>
            </div>

            {/* Solution Right: Visual presentation & Metrics Bento Boxes */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              
              <div className="bg-white text-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-200 flex-1 flex flex-col justify-between">
                <div>
                  <img 
                    src={DISCUSSION_IMAGE} 
                    alt="Rakan Bina professional site visit and discussion" 
                    className="w-full h-48 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono text-slate-400">Laporan Kemajuan Tapak</span>
                      <span className="text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full font-bold border border-green-100">
                        Aktif Setiap Hari
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">
                      Urus Pembinaan Mudah Dari Rumah / Pejabat
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      Setiap hari, anda akan menerima gambar resolusi tinggi, video pendek kemajuan, serta laporan bertulis mengenai apa yang telah disiapkan di tapak secara telus terus menerusi aplikasi WhatsApp.
                    </p>

                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                        <span>Kemas Kini Terbaru (Hari Ini):</span>
                      </div>
                      <ul className="text-[11px] text-slate-500 space-y-1 list-disc pl-4 font-sans">
                        <li>Pemasangan besi tapak (slab footing) selesai disemak.</li>
                        <li>Konkrit sedia bancuh (Ready-Mix Grade 30) dituang jam 11:30 pagi.</li>
                        <li>Dinding bata fasa 1 bermula esok pagi seperti CPM.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <a 
                    href="#interactive-consultation"
                    className="w-full flex items-center justify-center gap-1.5 py-3.5 text-xs font-bold text-white bg-[#FF6B35] hover:bg-[#E85A2A] rounded-2xl transition-all shadow-md shadow-orange-500/10 cursor-pointer"
                  >
                    Mula Berbincang Sekarang <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Quick Metrics (Bento Boxes) */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center shadow-sm hover:shadow-md transition-shadow">
                  <span className="block font-display text-3xl font-extrabold text-[#FF6B35]">30%</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Purata Penjimatan Kos</span>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center shadow-sm hover:shadow-md transition-shadow">
                  <span className="block font-display text-3xl font-extrabold text-[#FF6B35]">100%</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Ketelusan Aliran Tunai</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE US (KENAPA PILIH KAMI) */}
      <section id="manfaat" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="bg-blue-50 text-[#0F172A] px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-blue-100">
              Kenapa Pilih Rakan Bina?
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight leading-tight">
              Manfaat Utama Untuk Ketenangan Anda Dan Keluarga
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-sans">
              Membina rumah sendiri tidak bermakna anda perlu menjadi mangsa stres tapak pembinaan. Inilah perbezaan mutlak apabila anda melantik kami sebagai Rakan Bina:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            
            {/* Benefit 1 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-orange-50 text-[#FF6B35] rounded-2xl flex items-center justify-center mx-auto border border-orange-100">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  Jimat Banyak Masa
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">
                  Tiada lagi keperluan memandu ke tapak setiap petang selepas bekerja atau menghabiskan hujung minggu anda di kedai hardware.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-orange-50 text-[#FF6B35] rounded-2xl flex items-center justify-center mx-auto border border-orange-100">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  Kurangkan Stres
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">
                  Kami uruskan sebarang masalah disiplin tukang, isu pembekal lambat, atau pergaduhan kerja teknikal. Anda duduk bertenang.
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-orange-50 text-[#FF6B35] rounded-2xl flex items-center justify-center mx-auto border border-orange-100">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  Lebih Teratur
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">
                  Semua kerja berjalan mengikut turutan CPM profesional yang dirancang rapi supaya tiada kerja yang bertindih atau dirobohkan semula.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-orange-50 text-[#FF6B35] rounded-2xl flex items-center justify-center mx-auto border border-orange-100">
                  <TrendingDown className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  Kos Terkawal
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">
                  Aliran keluar masuk duit dipantau mengikut bajet BQ yang dipersetujui awal. Tiada caj harga melampau dari pembekal rakan kami.
                </p>
              </div>
            </div>

            {/* Benefit 5 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-orange-50 text-[#FF6B35] rounded-2xl flex items-center justify-center mx-auto border border-orange-100">
                  <HardHat className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  Pantau Dari Jauh
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans">
                  Anda tidak perlu berada di tapak pembinaan setiap hari. Cukup sekadar melihat laporan WhatsApp berkala dari pejabat atau mana-mana sahaja.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* 6. RISKS OF MANAGING ALONE (RISIKO URUS SENDIRI) */}
      <section id="risiko" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="bg-red-50 text-red-600 px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-red-100">
              Kisah Realiti Tapak Bina
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight leading-tight">
              3 Senario Risiko Utama Jika Anda Urus Pembinaan Seorang Diri
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-sans">
              Kami himpunkan kisah kejadian sebenar yang kerap menimpa pemilik tanah di Malaysia. <strong className="text-red-500">Klik pada mana-mana kad</strong> di bawah untuk melihat butiran cerita berserta anggaran kerugian kasar dan bagaimana kami menyelesaikannya.
            </p>
          </div>

          {/* Interactive Flip Cards Row */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {riskStories.map((story) => (
              <RiskCard
                key={story.id}
                id={story.id}
                title={story.title}
                story={story.story}
                lossEstimate={story.lossEstimate}
                solution={story.solution}
                victimName={story.victimName}
                impactList={story.impactList}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-slate-400 font-semibold font-sans">
              *Nota: Kisah di atas adalah berdasarkan rekod pemulihan tapak (site recovery) sebenar yang kami kendalikan.
            </p>
          </div>

        </div>
      </section>


      {/* OBJECTION HANDLER SECTION / FAQ */}
      <section id="faq" className="py-20 bg-[#F8FAFC] border-t border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center space-y-4 mb-12">
            <span className="bg-blue-50 text-[#0F172A] px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase border border-blue-100">
              Menjawab Keraguan Anda
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight">
              Soalan Lazim Mengenai Rakan Bina
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed font-sans">
              Kami mahu anda yakin dengan telus sebelum memulakan fasa rundingan. Berikut merupakan soalan lazim daripada bakal pemilik rumah.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:border-slate-300 transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-display font-bold text-slate-900 text-sm sm:text-base">
                    {faq.q}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      activeFaq === idx ? "transform rotate-180 text-[#FF6B35]" : ""
                    }`} 
                  />
                </button>
                
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-slate-100 bg-slate-50/50"
                    >
                      <p className="px-6 py-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 7. CALL TO ACTION AKHIR (CTA AKHIR) */}
      <section className="py-20 bg-[#0F172A] text-white relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="inline-block px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-orange-500/30">
              REVOLUSI BINA RUMAH MALAYSIA
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Rumah Impian Anda Lebih Mudah Dengan Rakan Yang Betul
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
              Jangan urus pembinaan rumah seorang diri lagi. Biar Rakan Bina menanggung segala bebanan operasi tapak pembinaan sementara anda menumpukan kepada keluarga dan kerjaya.
            </p>
          </div>

          {/* Limited Offer Campaign Box */}
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-slate-900 via-[#1E293B] to-slate-900 border-2 border-orange-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden text-left">
            {/* Tag/Badge */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-[#FF6B35] to-orange-500 text-slate-950 font-mono font-black text-[10px] tracking-widest px-4 py-1.5 rounded-bl-2xl uppercase shadow-md animate-pulse">
              Khas H2 2026
            </div>
            
            <div className="space-y-3 text-center sm:text-left">
              <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-orange-500/20">
                🚨 Kempen Pencarian Khas 
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                Slot Setengah Tahun Terakhir 2026
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans max-w-xl">
                Kami sedang mencari <strong className="text-orange-400 font-bold underline decoration-[#FF6B35] decoration-2">5 pemilik tanah terawal</strong> untuk memulakan projek pada fasa akhir tahun 2026. Nikmati <strong className="text-white underline decoration-green-400 font-bold">Diskaun Khas Yuran Perkhidmatan Pengurusan</strong> bagi mengunci kos pembinaan sebelum harga bahan binaan naik lagi!
              </p>
            </div>

            {/* Campaign Counters / Bento Subgrid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
              <div className="bg-slate-950/60 p-3 sm:p-4 rounded-2xl border border-slate-800 text-center">
                <span className="block text-2xl sm:text-3xl font-display font-black text-white">5</span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase tracking-wider font-bold block mt-1">Kuota Asal</span>
              </div>
              <div className="bg-slate-950/60 p-3 sm:p-4 rounded-2xl border border-slate-800 text-center relative">
                <span className="absolute -top-1 -right-1 bg-red-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase scale-90">
                  Laju!
                </span>
                <span className="block text-2xl sm:text-3xl font-display font-black text-orange-400">2 / 5</span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase tracking-wider font-bold block mt-1">Slot Diisi</span>
              </div>
              <div className="bg-[#FF6B35]/10 p-3 sm:p-4 rounded-2xl border border-[#FF6B35]/20 text-center">
                <span className="block text-2xl sm:text-3xl font-display font-black text-[#FF6B35]">3</span>
                <span className="text-[9px] sm:text-[10px] text-[#FF6B35] uppercase tracking-wider font-bold block mt-1">Baki Slot</span>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-left space-y-1">
                <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-ping shrink-0" />
                  <span>Saringan & kelayakan hanya terbuka bagi Lembah Klang</span>
                </p>
                <p className="text-[10px] text-slate-500 leading-normal font-sans">
                  *Terma diskaun yuran perkhidmatan tertakluk kepada kesediaan geran tanah dan saringan lokasi.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1.5 bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-[10px] font-mono font-bold border border-green-500/20">
                  ✔️ PERCUMA KONSULTASI
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/40 p-5 rounded-3xl border border-slate-800/60 max-w-xl mx-auto text-left space-y-3">
            <h4 className="font-display font-bold text-slate-300 text-xs sm:text-sm flex items-center gap-1.5 justify-center sm:justify-start">
              🛡️ Jaminan Perlindungan Rakan Bina:
            </h4>
            <div className="grid sm:grid-cols-2 gap-2 text-[11px] text-slate-400 font-semibold font-sans">
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#FF6B35]" />
                <span>Ketelusan Aliran Tunai 100% (No Markup)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#FF6B35]" />
                <span>Laporan Harian WhatsApp Terperinci</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#FF6B35]" />
                <span>Kawalan Kualiti Standard SOP Ketat</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#FF6B35]" />
                <span>Audit & Tapisan Tukang Berpengalaman</span>
              </div>
            </div>
          </div>

          {/* Dual Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2 max-w-lg mx-auto">
            <button
              onClick={() => handleWhatsAppClick("Final CTA - Sembang WhatsApp H2-2026")}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-2xl text-base shadow-lg shadow-green-500/20 transition-all cursor-pointer"
            >
              <Phone className="w-5 h-5 fill-current" /> WhatsApp Sekarang
            </button>
            <a
              href="#interactive-consultation"
              className="w-full sm:w-auto bg-[#FF6B35] hover:bg-[#E85A2A] text-white font-bold px-8 py-4 rounded-2xl text-base transition-all text-center cursor-pointer shadow-lg shadow-orange-500/15"
            >
              Rebut Slot Diskaun
            </a>
          </div>

          <div className="text-xs text-slate-400 font-semibold font-sans">
            *Daftar nama dan telefon anda di borang di atas untuk menyemak status kelayakan slot diskaun.
          </div>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-slate-900">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-lg bg-brand-blue flex items-center justify-center text-white font-display font-extrabold text-base border border-slate-800">
                RB
              </span>
              <div className="flex flex-col text-left">
                <span className="font-display font-extrabold text-base text-slate-200 tracking-tight leading-none">Rakan Bina</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase mt-0.5">Urus Pembinaan Rumah</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-slate-500">
              <a href="#masalah" className="hover:text-slate-300 transition-colors">Masalah Utama</a>
              <a href="#penyelesaian" className="hover:text-slate-300 transition-colors">Penyelesaian</a>
              <a href="#manfaat" className="hover:text-slate-300 transition-colors">Kenapa Kami</a>
              <a href="#risiko" className="hover:text-slate-300 transition-colors">Risiko Urus Sendiri</a>
              <a href="#faq" className="hover:text-slate-300 transition-colors">Soalan Lazim</a>
            </div>
          </div>

          <div className="space-y-4 text-center text-xs text-slate-600 max-w-3xl mx-auto leading-relaxed">
            <p className="text-slate-500 font-semibold uppercase tracking-wider font-mono">
              Penafian Undang-Undang Penting (Legal Disclaimer)
            </p>
            <p>
              Kami bukan kontraktor utama pembinaan dan kami tidak melakukan aktiviti sub-kontraktor fizikal secara langsung. Kami juga bukan perunding teknikal bertauliah (seperti Jurutera Profesional atau Arkitek Berdaftar). Kami ialah Rakan Bina, sebuah penyedia perkhidmatan pengurusan pembinaan bebas (Independent Construction Management Service) yang dilantik sepenuhnya oleh pemilik tanah untuk memantau, menyelaraskan, merancang dan mengurus projek pembinaan secara telus bagi pihak mereka.
            </p>
            <p className="pt-4 text-slate-700">
              Hak Cipta Terpelihara © {new Date().getFullYear()} Rakan Bina Services (Malaysia). Semua maklumat diuji mengikut kesesuaian industri tempatan.
            </p>
          </div>

        </div>
      </footer>


      {/* FLOATING WHATSAPP BUTTON (BOTTOM-RIGHT) */}
      <button
        onClick={() => handleWhatsAppClick("Floating Button")}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all animate-bounce cursor-pointer group"
        title="Hubungi Rakan Bina melalui WhatsApp"
      >
        <Phone className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline font-bold text-sm tracking-wide">
          Sembang WhatsApp
        </span>
      </button>

    </div>
  );
}
