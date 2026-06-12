/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Heart, Stars } from "lucide-react";

interface CinematicCreditsProps {
  partnerName: string;
}

export default function CinematicCredits({ partnerName }: CinematicCreditsProps) {
  // Ordered sequence of messages for the credits section
  const creditLines = [
    { text: "De todas as pessoas deste mundo...", delay: 0.2 },
    { text: "Eu escolheria você.", delay: 1.8 },
    { text: "Hoje.", delay: 3.4 },
    { text: "Amanhã.", delay: 4.6 },
    { text: "E todos os dias da minha vida.", delay: 5.8 },
  ];

  return (
    <section
      id="cinematic-credits-section"
      className="relative min-h-screen bg-black text-white flex flex-col justify-between items-center py-20 px-4 overflow-hidden"
    >
      {/* Absolute background galaxy particle dust */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[15%] left-[20%] w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{ animationDuration: "5000ms" }} />
        <div className="absolute top-[40%] right-[30%] w-0.5 h-0.5 bg-[#ffdca3] rounded-full animate-pulse" style={{ animationDuration: "3500ms" }} />
        <div className="absolute bottom-[25%] left-[45%] w-1 h-1 bg-rose-400 rounded-full animate-pulse" style={{ animationDuration: "4000ms" }} />
      </div>

      {/* Top credit header label */}
      <div className="relative z-10 text-center select-none pt-4">
        <span className="text-[10px] font-mono tracking-[0.3em] font-semibold text-neutral-500 uppercase h-6 block">
          NOTAS FINAIS DO DIRETOR
        </span>
      </div>

      {/* Main Credits Sequence rolling on scroll/reveal */}
      <div className="relative z-10 max-w-2xl w-full mx-auto flex-1 flex flex-col justify-center items-center text-center space-y-12 my-10 select-none">
        <div className="space-y-6">
          {creditLines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.3, delay: line.delay, ease: "easeOut" }}
              className={`font-serif tracking-wide leading-relaxed text-balance text-neutral-300
                ${idx === 1 ? "text-xl md:text-3xl text-amber-200 font-medium" : ""}
                ${idx > 1 ? "text-lg md:text-2xl text-rose-100 font-normal italic" : "text-base md:text-xl"}
              `}
            >
              {line.text}
            </motion.p>
          ))}
        </div>

        {/* Floating Heart & Partner Name reveal credits style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.5, delay: 7.2 }}
          className="space-y-6 pt-10"
        >
          {/* Pulsating Ruby heart icon */}
          <div className="flex justify-center relative">
            <Heart className="w-10 h-10 text-red-600 fill-current animate-beat-slow filter drop-shadow-[0_0_15px_rgba(239,68,68,0.7)]" />
            <span className="absolute inset-x-0 -bottom-1 flex justify-center text-amber-300 animate-pulse">
              <Stars className="w-4 h-4 animate-spin" style={{ animationDuration: "8s" }} />
            </span>
          </div>

          <div className="space-y-2">
            {/* Elegant large serif call of partner's name */}
            <h3 className="font-serif text-3xl md:text-5xl font-black tracking-widest text-[#ffdca3] uppercase font-bold filter drop-shadow">
              {partnerName}
            </h3>
            
            <p className="font-sans text-xs md:text-sm tracking-[0.25em] text-neutral-400 font-bold uppercase py-1">
              FELIZ DIA DOS NAMORADOS
            </p>
          </div>
        </motion.div>
      </div>

      {/* Minimal copyright/dedication tag in credits style at the very bottom */}
      <div className="relative z-10 text-center text-neutral-600 font-mono text-[9px] tracking-[0.2em] uppercase select-none pb-4">
        <span>© {new Date().getFullYear()} • PRODUZIDO COM AMOR DO COMEÇO AO FIM</span>
      </div>
    </section>
  );
}
