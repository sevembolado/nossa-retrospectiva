/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Stars } from "lucide-react";

interface SplashScreenProps {
  partnerName: string;
  anniversaryDate: string;
  onStart: () => void;
}

export default function SplashScreen({ partnerName, anniversaryDate, onStart }: SplashScreenProps) {
  const [step, setStep] = useState(0);

  // Format anniversary date to a Portuguese romantic date string
  // ISO: 2025-11-28 -> "28 de novembro de 2025"
  const getFormattedDate = () => {
    try {
      const date = new Date(anniversaryDate);
      if (isNaN(date.getTime())) return "28 de novembro de 2025";
      const day = date.getDate();
      const monthNames = [
        "janeiro", "fevereiro", "março", "abril", "maio", "junho",
        "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
      ];
      const month = monthNames[date.getMonth()];
      const year = date.getFullYear();
      return `${day} de ${month} de ${year}`;
    } catch {
      return "28 de novembro de 2025";
    }
  };

  useEffect(() => {
    // Stage 0: Show "Existe uma história que mudou minha vida." immediately.
    // Stage 1: After 2.5 seconds, reveal "Ela começou em..."
    const t1 = setTimeout(() => {
      setStep(1);
    }, 2800);

    // Stage 2: After another 2.5 seconds, reveal "Quando eu conheci você."
    const t2 = setTimeout(() => {
      setStep(2);
    }, 5600);

    // Stage 3: After another 2 seconds, fade in the grand "Começar" button
    const t3 = setTimeout(() => {
      setStep(3);
    }, 8500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div
      id="splash-screen"
      className="fixed inset-0 z-50 bg-[#030209] flex flex-col items-center justify-center text-center p-6 select-none overflow-hidden"
    >
      {/* Background Star Ambient Dust */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[20%] left-[30%] w-0.5 h-0.5 bg-white rounded-full animate-ping duration-1000" />
        <div className="absolute top-[50%] left-[70%] w-1 h-1 bg-amber-200 rounded-full animate-pulse duration-3000" />
        <div className="absolute top-[80%] left-[15%] w-0.5 h-0.5 bg-indigo-200 rounded-full animate-pulse duration-[5000ms]" />
        <div className="absolute top-[10%] right-[10%] w-1.5 h-1.5 bg-[#ffdca3]/30 rounded-full animate-ping duration-[7000ms]" />
        
        {/* Soft nebula behind opening text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-burgundy/15 rounded-full filter blur-[100px]" />
      </div>

      <div className="max-w-2xl mx-auto space-y-12 relative z-10">
        
        {/* Sentence 1 */}
        <AnimatePresence>
          {step >= 0 && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="font-serif text-lg md:text-2xl text-neutral-300 tracking-wide select-none"
            >
              "Existe uma história que mudou minha vida."
            </motion.p>
          )}
        </AnimatePresence>

        {/* Sentence 2 */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="font-serif text-xl md:text-3xl text-amber-200 font-medium select-none"
            >
              Ela começou em {getFormattedDate()}.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Sentence 3 */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="font-serif text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-[#ffdca3] font-bold select-none"
            >
              Quando eu conheci você, {partnerName}.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Pulsing Star Start Button */}
        <div className="min-h-[90px] flex items-center justify-center pt-8">
          <AnimatePresence>
            {step >= 3 && (
              <motion.button
                id="btn-start-cinematic-history"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileActive={{ scale: 0.95 }}
                transition={{ duration: 1.2, type: "spring", stiffness: 80 }}
                onClick={onStart}
                className="relative overflow-hidden px-8 py-4 rounded-full bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-800 hover:to-amber-700 text-white font-sans font-bold tracking-widest text-sm uppercase shadow-[0_0_30px_rgba(239,68,68,0.45)] hover:shadow-[0_0_40px_rgba(239,68,68,0.6)] cursor-pointer flex items-center gap-3 active:scale-95 transition-all"
              >
                {/* Shining effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite]" />
                <Heart className="w-5 h-5 text-rose-300 fill-current animate-beat-slow" />
                <span>Começar nossa história</span>
                <Stars className="w-4 h-4 text-amber-100 animate-spin" style={{ animationDuration: "6s" }} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Screen frame coordinates to give landing page premium aesthetic */}
      <span className="absolute bottom-6 left-6 font-mono text-[9px] text-[#e8c39e]/20 tracking-widest uppercase">
        Amor Infinito • Inicializando
      </span>
      <span className="absolute bottom-6 right-6 font-mono text-[9px] text-[#e8c39e]/20 tracking-widest uppercase">
        Dia dos Namorados 2026
      </span>
    </div>
  );
}
