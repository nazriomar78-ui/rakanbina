import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Home, HelpCircle, User, CheckCircle2, ArrowRight, ArrowLeft, Phone } from "lucide-react";

interface FormState {
  lokasi: string;
  statusTanah: string;
  luasRumah: string;
  anggaranBajet: string;
  masalahTerbesar: string;
  nama: string;
  telefon: string;
}

const LOKASI_OPTIONS = [
  "Selangor", "Kuala Lumpur", "Johor", "Negeri Sembilan", "Melaka", "Perak", "Pulau Pinang", "Pahang", "Kedah & Perlis", "Terengganu & Kelantan", "Sabah & Sarawak"
];

const STATUS_TANAH_OPTIONS = [
  "Dah ada geran individu", "Geran kongsi / bahagian", "Tanah warisan / keluarga", "Dalam proses urusan beli", "Belum ada tanah"
];

const LUAS_OPTIONS = [
  "Bawah 1,500 sqft (Sederhana)", "1,500 - 2,500 sqft (Banglo Biasa)", "2,500 - 4,000 sqft (Banglo Besar)", "Atas 4,000 sqft (Mewah)"
];

const BAJET_OPTIONS = [
  "RM150k - RM250k", "RM250k - RM400k", "RM400k - RM600k", "RM600k ke atas"
];

const MASALAH_OPTIONS = [
  "Tak sempat pantau tapak & beli bahan",
  "Tak tahu cari tukang yang boleh dipercayai",
  "Takut projek terbengkalai & kontraktor lari",
  "Tak tahu cara runding harga & kawal kos"
];

export default function InteractiveForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormState>({
    lokasi: "",
    statusTanah: "",
    luasRumah: "",
    anggaranBajet: "",
    masalahTerbesar: "",
    nama: "",
    telefon: "",
  });

  const [errors, setErrors] = useState<string>("");

  const updateField = (field: keyof FormState, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors("");
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.lokasi) {
        setErrors("Sila pilih lokasi tanah anda.");
        return;
      }
      if (!formData.statusTanah) {
        setErrors("Sila pilih status tanah.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.luasRumah) {
        setErrors("Sila pilih anggaran keluasan rumah.");
        return;
      }
      if (!formData.anggaranBajet) {
        setErrors("Sila pilih anggaran bajet pembinaan.");
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!formData.masalahTerbesar) {
        setErrors("Sila pilih cabaran utama anda.");
        return;
      }
      if (!formData.nama.trim()) {
        setErrors("Sila masukkan nama anda.");
        return;
      }
      setStep(4);
    }
  };

  const handleBack = () => {
    setErrors("");
    if (step > 1) setStep(step - 1);
  };

  // Generate WhatsApp message and URL
  const getWhatsAppUrl = () => {
    const phoneNumber = "60126717472"; // WhatsApp target phone number
    const text = `Salam Rakan Bina,\n\nSaya ingin menempah Sesi Konsultasi Percuma untuk membina rumah atas tanah sendiri.\n\nBerikut adalah maklumat saya:\n\n👤 *Nama:* ${formData.nama}\n📍 *Lokasi Tanah:* ${formData.lokasi}\n📋 *Status Tanah:* ${formData.statusTanah}\n📐 *Keluasan Rumah:* ${formData.luasRumah}\n💰 *Anggaran Bajet:* ${formData.anggaranBajet}\n⚠️ *Cabaran Utama:* ${formData.masalahTerbesar}\n\nMohon bantu saya untuk fasa seterusnya. Terima kasih!`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div id="interactive-consultation" className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden max-w-lg w-full mx-auto">
      {/* Header Form */}
      <div className="bg-brand-blue p-5 text-white">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs uppercase tracking-wider font-mono text-slate-300">Penilaian Projek Rumah</span>
          <span className="text-xs bg-orange-500/20 text-orange-400 px-2.5 py-0.5 rounded-full font-medium border border-orange-500/30">
            Langkah {step} daripada 4
          </span>
        </div>
        <h3 className="font-display font-bold text-lg text-slate-100">Tempah Konsultasi Percuma</h3>
        <p className="text-xs text-slate-300 mt-1">Lengkapkan maklumat untuk kami sesuaikan penyelesaian.</p>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
          <div 
            className="bg-orange-500 h-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-orange-500" /> Dimanakah lokasi tanah anda?
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {LOKASI_OPTIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => updateField("lokasi", loc)}
                      className={`text-left px-3 py-2 text-xs rounded-lg border transition-all ${
                        formData.lokasi === loc
                          ? "border-orange-500 bg-orange-50/50 text-orange-700 font-medium"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-500" /> Apakah status pemilikan tanah?
                </label>
                <div className="space-y-2">
                  {STATUS_TANAH_OPTIONS.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updateField("statusTanah", status)}
                      className={`w-full text-left px-4 py-2 text-xs rounded-lg border flex items-center justify-between transition-all ${
                        formData.statusTanah === status
                          ? "border-orange-500 bg-orange-50/50 text-orange-700 font-medium"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <span>{status}</span>
                      {formData.statusTanah === status && (
                        <span className="w-2 h-2 rounded-full bg-orange-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <Home className="w-4 h-4 text-orange-500" /> Cadangan keluasan rumah impian?
                </label>
                <div className="space-y-2">
                  {LUAS_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateField("luasRumah", opt)}
                      className={`w-full text-left px-4 py-3 text-xs rounded-lg border flex items-center justify-between transition-all ${
                        formData.luasRumah === opt
                          ? "border-orange-500 bg-orange-50/50 text-orange-700 font-medium"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <span>{opt}</span>
                      {formData.luasRumah === opt && (
                        <span className="w-2 h-2 rounded-full bg-orange-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  💰 Anggaran bajet binaan anda?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BAJET_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateField("anggaranBajet", opt)}
                      className={`text-center py-2.5 text-xs rounded-lg border transition-all ${
                        formData.anggaranBajet === opt
                          ? "border-orange-500 bg-orange-50/50 text-orange-700 font-medium"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-orange-500" /> Apakah kerisauan atau cabaran terbesar anda?
                </label>
                <div className="space-y-2">
                  {MASALAH_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateField("masalahTerbesar", opt)}
                      className={`w-full text-left px-4 py-2.5 text-xs rounded-lg border flex items-center justify-between transition-all ${
                        formData.masalahTerbesar === opt
                          ? "border-orange-500 bg-orange-50/50 text-orange-700 font-medium"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <span className="pr-2">{opt}</span>
                      {formData.masalahTerbesar === opt && (
                        <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-orange-500" /> Nama Penuh Anda
                </label>
                <input
                  type="text"
                  placeholder="Masukkan nama anda"
                  value={formData.nama}
                  onChange={(e) => updateField("nama", e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-slate-800"
                />
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="text-center py-4 space-y-5"
            >
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto text-orange-500 border border-orange-100">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-display font-bold text-lg text-slate-800">Sedia Untuk Bersua Rakan Bina?</h4>
                <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                  Terima kasih <span className="font-semibold text-slate-800">{formData.nama}</span>! Kami telah menyusun maklumat projek anda. Klik butang di bawah untuk menghantar profil ke WhatsApp kami bagi sesi konsultasi percuma 30 minit.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl text-left text-xs space-y-2 border border-slate-100 max-w-sm mx-auto font-sans">
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-400">Lokasi:</span>
                  <span className="font-medium text-slate-700">{formData.lokasi}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-400">Status Tanah:</span>
                  <span className="font-medium text-slate-700">{formData.statusTanah}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-400">Anggaran Keluasan:</span>
                  <span className="font-medium text-slate-700">{formData.luasRumah}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-400">Anggaran Bajet:</span>
                  <span className="font-medium text-slate-700">{formData.anggaranBajet}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Cabaran Utama:</span>
                  <span className="font-medium text-slate-700 truncate max-w-[200px]">{formData.masalahTerbesar}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error message */}
        {errors && (
          <div className="mt-3 p-2.5 bg-red-50 text-red-600 rounded-lg text-xs font-medium text-center border border-red-100">
            {errors}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100">
          {step > 1 && step < 4 && (
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Kembali
            </button>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-xl shadow-md shadow-orange-500/10 transition-all cursor-pointer"
            >
              Seterusnya <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="w-full flex flex-col gap-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-green-500 hover:bg-green-600 rounded-xl shadow-lg shadow-green-500/20 transition-all text-center animate-pulse cursor-pointer"
              >
                <Phone className="w-4 h-4 fill-current" /> Hantar WhatsApp & Sembang Sekarang
              </a>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setFormData({
                    lokasi: "",
                    statusTanah: "",
                    luasRumah: "",
                    anggaranBajet: "",
                    masalahTerbesar: "",
                    nama: "",
                    telefon: "",
                  });
                }}
                className="text-center text-xs text-slate-400 hover:text-slate-600 pt-1 transition-all"
              >
                Mula Penilaian Baru
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
