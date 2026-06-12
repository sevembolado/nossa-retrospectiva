/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Lock, Sparkles } from "lucide-react";

interface SealedLetterProps {
  partnerName: string;
  letterTitle: string;
  letterParagraphs: string[];
}

export default function SealedLetter({ partnerName, letterTitle, letterParagraphs }: SealedLetterProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  // Floating heart particles for the burst effect
  const [burstHearts, setBurstHearts] = useState<{ id: number; left: number; size: number; delay: number }[]>([]);

  const handleOpenLetter = () => {
    // Generate burst of hearts
    const hearts = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: 15 + Math.random() * 70, // 15% to 85%
      size: 15 + Math.random() * 25, // 15px to 40px
      delay: Math.random() * 0.8,
    }));
    setBurstHearts(hearts);
    setShowHearts(true);

    // Diminishes global background sound volume if possible or requests a callback
    try {
      const audioElements = document.querySelectorAll("audio");
      audioElements.forEach((el) => {
        // Find background sound players and reduce volume from e.g. 1.0 to 0.25 for comfortable romantic reading
        if (el.src.includes("SoundHelix-Song-1") || el.id === "bg-music-player") {
          el.volume = 0.25;
        }
      });
    } catch (e) {
      console.log("Could not dim volume automatically:", e);
    }

    setIsOpened(true);
  };

  return (
    <section
      id="sealed-letter-special-section"
      className="py-24 bg-[#030209] text-white relative z-20 px-4 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background starlight layer */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-white rounded-full animate-ping duration-2000" />
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-rose-400 rounded-full animate-pulse duration-1500" />
      </div>

      {/* Burst hearts explosion backdrop */}
      <AnimatePresence>
        {showHearts && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            {burstHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: "110vh", scale: 0.5, rotate: 0 }}
                animate={{ opacity: [0.3, 0.9, 0.9, 0], y: "-10vh", scale: [0.5, 1.2, 1, 0.7], rotate: 360 }}
                transition={{ duration: 4.5, delay: h.delay, ease: "easeOut" }}
                className="absolute text-rose-500 fill-current"
                style={{
                  left: `${h.left}%`,
                  width: `${h.size}px`,
                  height: `${h.size}px`,
                }}
              >
                <Heart className="w-full h-full" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-3xl w-full mx-auto relative z-10 text-center space-y-6">
        
        {/* Title Header */}
        <div className="space-y-3">
          <span className="text-xs font-mono tracking-widest text-[#ffdca3] uppercase bg-white/5 px-4 py-1.5 rounded-full inline-block border border-white/10 shadow-sm">
            O Momento Mais Esperado
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-amber-100">
            Minha Carta de Amor
          </h2>
          <p className="font-sans text-neutral-400 max-w-sm mx-auto text-xs md:text-sm">
            Chegamos ao ponto de maior entrega da nossa jornada. Preparei este envelope selado com toda a sinceridade do meu coração.
          </p>
        </div>

        <div className="pt-6 relative max-w-lg mx-auto w-full min-h-[360px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              /* Envelope Fechado (Sealed State) Layout */
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                transition={{ duration: 0.6 }}
                className="w-full bg-gradient-to-tr from-[#25101a] via-[#5c0f18] to-[#1d0b12] rounded-3xl p-8 border-2 border-amber-400/40 shadow-3xl text-center relative overflow-hidden group py-12"
              >
                {/* Envelope traditional line graphics */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-rose-500 to-amber-300" />
                <div className="absolute top-6 left-6 text-[#ffdca3]/20 font-serif text-xs italic tracking-widest uppercase">
                  CONFIDENCIAL
                </div>
                
                {/* Beautiful Gold Stamped Lock Seal */}
                <div className="my-6 relative flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 flex items-center justify-center shadow-[0_0_20px_rgba(251,191,36,0.6)] group-hover:scale-105 transition-transform duration-300 relative border-4 border-double border-amber-100">
                    <Lock className="w-8 h-8 text-neutral-900 animate-pulse" />
                  </div>
                  {/* Miniature twinkling sparkles */}
                  <span className="absolute top-0 right-[35%] text-amber-200 animate-bounce">
                    <Sparkles className="w-4 h-4" />
                  </span>
                </div>

                <div className="space-y-4 max-w-xs mx-auto">
                  <h3 className="font-serif text-xl font-bold text-amber-100">
                    Para: {partnerName}
                  </h3>
                  <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                    Clique abaixo para romper o lacre, liberar uma explosão de carinho e ler a mensagem silenciosa da minha alma.
                  </p>
                </div>

                {/* Big Action Button: Abrir meu coração */}
                <button
                  id="btn-open-sealed-heart"
                  onClick={handleOpenLetter}
                  className="mt-8 relative overflow-hidden h-14 bg-gradient-to-r from-[#ffd8ab] to-amber-400 hover:from-white hover:to-amber-300 text-[#5c0f18] font-sans font-black tracking-widest text-xs uppercase px-10 rounded-full cursor-pointer shadow-[0_0_25px_rgba(251,191,36,0.4)] hover:shadow-[0_0_35px_rgba(251,191,36,0.55)] flex items-center justify-center gap-2.5 mx-auto active:scale-95 transition-all"
                >
                  <Heart className="w-4 h-4 fill-current text-red-600 animate-bounce" />
                  <span>🔒 Abrir meu coração</span>
                </button>
              </motion.div>
            ) : (
              /* Envelope Aberto (Letter Unfolded Content view) with premium ivory textured visual */
              <motion.div
                key="open-journal-sheet"
                initial={{ opacity: 0, scale: 0.9, y: 100 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.2, type: "spring", stiffness: 45 }}
                className="w-full bg-[#fffdfa] text-neutral-800 rounded-3xl p-6 sm:p-10 md:p-12 shadow-3xl text-left relative overflow-hidden border-2 border-[#e3d5b8]"
                style={{
                  backgroundImage: "radial-gradient(#c4a25c15 1.5px, transparent 1.5px)",
                  backgroundSize: "24px 24px"
                }}
              >
                {/* Visual binder background lines to look like luxury letters */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-red-600 via-[#5c0f18] to-[#c4a25c]" />
                
                {/* Header */}
                <div className="flex items-center justify-between border-b pb-4 mb-6 border-neutral-200/65 text-xs font-mono text-neutral-400 uppercase">
                  <span>CAPÍTULO FINAL • CARTA DE AMOR</span>
                  <span className="text-red-600 font-bold animate-pulse flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-current" /> ABERTA
                  </span>
                </div>

                <div className="space-y-6">
                  {/* Subject Title heading */}
                  <h3 id="open-letter-subject-title" className="font-serif text-2xl md:text-3.5xl font-extrabold text-[#5c0f18] text-balance tracking-tight leading-tight">
                    {letterTitle}
                  </h3>

                  {/* Letter Paragraphs mapped with deluxe initials dropping caps */}
                  <div className="space-y-5 font-serif text-neutral-700 italic text-sm md:text-base leading-relaxed text-balance">
                    {letterParagraphs.map((para, i) => (
                      <p key={i} className="first-letter:text-3xl first-letter:font-black first-letter:text-[#5c0f18] first-letter:mr-1 first-letter:float-left">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Handwritten warm closing details signature */}
                  <div className="pt-8 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between text-neutral-500 text-xs font-mono gap-4">
                    <div className="space-y-1 text-center sm:text-left">
                      <p>Sempre seu,</p>
                      <p className="font-bold text-neutral-600">Seu Namorado Apaixonado</p>
                    </div>
                    <div className="font-script text-3xl text-red-700 font-bold">
                      Com todo o meu amor ❤️
                    </div>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
