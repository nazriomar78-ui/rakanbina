import React, { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, ArrowRight, RefreshCw, CheckCircle2, ShieldAlert } from "lucide-react";

interface RiskCardProps {
  key?: React.Key;
  id: number;
  title: string;
  story: string;
  lossEstimate: string;
  solution: string;
  victimName: string;
  impactList: string[];
}

export default function RiskCard({ id, title, story, lossEstimate, solution, victimName, impactList }: RiskCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full max-w-sm mx-auto h-[450px] perspective-1000 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <div
        className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Side */}
        <div className="absolute inset-0 w-full h-full bg-white rounded-3xl shadow-md border border-slate-200 p-6 flex flex-col justify-between backface-hidden">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1 border border-red-200">
                <AlertTriangle className="w-3.5 h-3.5 text-red-500" /> KES {id}
              </span>
              <button 
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-50 transition-all flex items-center gap-1 text-xs"
                title="Pusing kad"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(!isFlipped);
                }}
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-mono text-slate-400">Pusing</span>
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-bold text-lg text-slate-900 leading-snug">
                {title}
              </h4>
              <p className="text-xs text-red-500 font-semibold font-sans italic">
                Kisahnya: {victimName}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed font-sans line-clamp-6">
                "{story}"
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="bg-red-50/50 p-3.5 rounded-xl border border-red-100/50">
              <span className="block text-[10px] uppercase tracking-wider text-red-500 font-bold font-mono">
                Anggaran Kerugian Kasar
              </span>
              <span className="text-xl font-mono font-bold text-red-600">
                {lossEstimate}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs font-semibold text-brand-orange">
              <span>Klik untuk cara elak risiko ini</span>
              <ArrowRight className="w-4 h-4 animate-bounce" />
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 w-full h-full bg-brand-blue rounded-3xl shadow-md p-6 flex flex-col justify-between rotate-y-180 backface-hidden text-white border border-slate-800">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1 border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> SOLUSI RAKAN BINA
              </span>
              <button 
                className="text-slate-400 hover:text-slate-300 p-1.5 rounded-full hover:bg-slate-800/50 transition-all flex items-center gap-1 text-xs"
                title="Pusing kad"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(!isFlipped);
                }}
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-mono text-slate-400">Pusing</span>
              </button>
            </div>

            <div className="space-y-3">
              <h4 className="font-display font-bold text-base text-slate-100 leading-snug">
                Bagaimana Rakan Bina Melindungi Anda?
              </h4>
              
              <div className="space-y-2">
                {impactList.map((imp, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <ShieldAlert className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <span>{imp}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                {solution}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/10 text-center">
              <span className="block text-[10px] uppercase tracking-wider text-emerald-400 font-bold font-mono">
                Kerugian Diselamatkan
              </span>
              <span className="text-lg font-mono font-bold text-emerald-400">
                RM0.00 (Dijamin Teratur)
              </span>
            </div>

            <div className="text-center text-[11px] text-slate-400 font-medium">
              Klik kad untuk kembali ke kisah risiko
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
