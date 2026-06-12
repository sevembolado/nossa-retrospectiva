/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { TimelineEvent } from "../types";
import { Heart, Calendar, Star, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface TimelineSectionProps {
  events: TimelineEvent[];
}

interface CosmosStar {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
}

export default function TimelineSection({ events }: TimelineSectionProps) {
  const [decorStars, setDecorStars] = useState<CosmosStar[]>([]);

  useEffect(() => {
    // Generate static stable stars for the universe background mimicking the high fidelity galaxy
    const starColors: ("amber" | "cyan" | "white")[] = ["white", "amber", "white", "cyan", "amber", "white"];
    const stars: CosmosStar[] = Array.from({ length: 110 }, (_, i) => {
      const color = starColors[i % starColors.length];
      const size = color === "amber" 
        ? Math.random() * 2 + 0.8  // golden dust particles
        : color === "cyan" 
          ? Math.random() * 2.5 + 1 // beautiful celestial blue sparks
          : Math.random() * 3 + 0.6; // standard white diamonds
          
      return {
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size,
        delay: `${Math.random() * 6}s`,
        duration: `${4 + Math.random() * 6}s`,
        color,
        glow: Math.random() > 0.65,
      };
    });
    setDecorStars(stars);
  }, []);

  return (
    <section
      id="timeline-section"
      className="py-28 bg-[#030209] relative overflow-hidden z-10 px-4 text-white"
    >
      {/* Galactic Universe Background Layer */}
      <div id="galaxy-universe" className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
        {/* Deep starry space gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030209] via-[#0b081c] to-[#04030a]" />

        {/* Glowing Nebula Dust Lanes - Purple, blue, indigo haze */}
        <div className="absolute top-[8%] left-[-15%] w-[130%] h-[550px] bg-gradient-to-r from-transparent via-[#132759]/30 via-[#2f134f]/25 via-transparent to-transparent rotate-[-18deg] filter blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[10%] right-[-10%] w-[120%] h-[500px] bg-gradient-to-r from-transparent via-[#1c1242]/30 via-[#401230]/20 via-transparent to-transparent rotate-[15deg] filter blur-[130px] mix-blend-screen" />

        {/* Slanted Cosmic Galactic Disk corresponding to the user reference image */}
        <div className="absolute top-[28%] left-[-20%] w-[140%] h-[340px] bg-gradient-to-r from-transparent via-amber-600/10 via-[#e0914d]/15 via-[#23589b]/12 to-transparent rotate-[-14deg] filter blur-[95px] mix-blend-screen" />
        <div className="absolute top-[36%] left-[-10%] w-[120%] h-[180px] bg-gradient-to-r from-transparent via-[#ffdda6]/15 via-amber-400/10 via-transparent to-transparent rotate-[-15deg] filter blur-[70px] mix-blend-screen animate-pulse duration-10000" />
        
        {/* Supermassive Galactic Core (Bright Central Glow as seen in Vecteezy photo) */}
        <div className="absolute top-[32%] left-[12%] md:left-[32%] w-[400px] h-[350px] rounded-full bg-gradient-to-r from-amber-500/20 via-amber-300/10 to-transparent filter blur-[110px] mix-blend-screen" />
        <div className="absolute top-[36%] left-[18%] md:left-[38%] w-[140px] h-[140px] rounded-full bg-amber-100/30 filter blur-[45px] mix-blend-screen animate-pulse duration-4000" />
        <div className="absolute top-[39%] left-[22%] md:left-[42%] w-16 h-16 rounded-full bg-white/60 filter blur-[10px] mix-blend-screen" />

        {/* Standard Sparkles and customizable star clusters */}
        {decorStars.map((star) => {
          let starColor = "rgba(255, 255, 255, 0.9)";
          let shadowColor = "rgba(255, 255, 255, 0.4)";
          if (star.color === "amber") {
            starColor = "rgba(254, 215, 170, 0.95)"; // elegant warm gold dust
            shadowColor = "rgba(245, 158, 11, 0.65)";
          } else if (star.color === "cyan") {
            starColor = "rgba(165, 243, 252, 0.95)"; // bright neon universe blue-cyan
            shadowColor = "rgba(6, 182, 212, 0.55)";
          }

          return (
            <div
              key={star.id}
              className={`absolute rounded-full pointer-events-none ${
                star.glow ? "animate-pulse" : "opacity-75"
              }`}
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: starColor,
                animationDelay: star.delay,
                animationDuration: star.duration,
                boxShadow: star.glow
                  ? `0 0 ${star.size * 3}px ${shadowColor}, 0 0 ${star.size * 6}px ${shadowColor}`
                  : `0 0 ${star.size * 1.5}px ${shadowColor}`,
              }}
            />
          );
        })}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-20 space-y-3">
          <span className="text-xs font-mono tracking-widest text-[#ffdca3] uppercase bg-white/5 px-4 py-1.5 rounded-full inline-block border border-white/10 shadow-[0_0_15px_rgba(253,220,163,0.1)]">
            Nossos Capítulos das Estrelas
          </span>
          <h2 id="timeline-title" className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-[#ffdca3] my-3">
            Nossa Linha do Tempo Estelar
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-400/55 to-transparent mx-auto my-3" />
          <p className="font-sans text-neutral-300 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            O nosso amor nasceu guiado pelo brilho do cosmos. Siga o caminho estelar de poeira cósmica dourada para viajar pelos capítulos mais floridos do nosso universo:
          </p>
        </div>

        {/* Timeline Path (O CAMINHO) showing the glowing star trail */}
        <div className="relative ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2">
          {/* Main Glowing Trail representing the cosmic path / galactic spiral thread */}
          <div className="absolute top-0 bottom-0 left-[2px] md:left-0 w-[4px] md:-translate-x-1/2 bg-gradient-to-b from-blue-500 via-amber-300 via-rose-400 via-indigo-400 to-amber-200 rounded-full shadow-[0_0_14px_rgba(251,191,36,0.9),_0_0_24px_rgba(59,130,246,0.6)] z-10" />

          {events.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 50, x: isEven ? -25 : 25 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.08, type: "spring", stiffness: 60 }}
                className={`relative mb-16 md:w-1/2 ${
                  isEven ? "md:mr-auto md:pr-12 md:text-right" : "md:ml-auto md:pl-12 md:text-left"
                } pl-8 md:pl-0`}
              >
                {/* Glowing Stellar Node on the path, responsive-aligned to the central line */}
                <div
                  className={`absolute top-2 w-7 h-7 rounded-full bg-[#05040a] border-2 border-amber-300 flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,1)] z-20 
                    left-[-10px] md:translate-y-0
                    ${isEven 
                      ? "md:left-auto md:right-0 md:translate-x-1/2" 
                      : "md:right-auto md:left-0 md:-translate-x-1/2"}`}
                >
                  <Heart className="w-3.5 h-3.5 text-rose-400 fill-current animate-pulse" />
                </div>

                {/* Translucent Cosmic Glassmorphism Card */}
                <div className="bg-[#0b0918]/85 border border-white/10 p-5 sm:p-6 rounded-2xl shadow-xl hover:shadow-[0_0_25px_rgba(251,191,36,0.18)] hover:border-amber-300/40 transition-all duration-300 group overflow-hidden relative backdrop-blur-md">
                  {/* Subtle top amber-gold glowing ray */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-amber-300 to-rose-400" />
                  <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-white/[0.01] group-hover:bg-amber-300/[0.04] transition-colors duration-500 pointer-events-none" />

                  {/* Sector label coordinate to make it look like a map coordinate */}
                  <span className="absolute bottom-3 right-4 font-mono text-[9px] text-white/20 select-none tracking-widest hidden sm:inline">
                    ORBIT SECTOR 0{index + 1}
                  </span>

                  {/* Date Bubble style with Cosmic sparkle */}
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-amber-200 bg-white/5 py-1 px-3 rounded-full mb-3 border border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{event.date}</span>
                  </div>

                  {/* Illustrative Image */}
                  {event.imageUrl && (
                    <div className="w-full h-52 rounded-xl overflow-hidden mb-4 relative border border-white/5">
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0918] via-black/10 to-transparent pointer-events-none" />
                      
                      {/* Glitter Sparkle Indicator on image */}
                      <span className="absolute top-3 right-3 text-[#ffdda6] bg-black/50 p-1.5 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                        <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                      </span>
                    </div>
                  )}

                  {/* Text Title */}
                  <h3 className="font-serif text-lg md:text-xl font-bold text-amber-200 mb-2 group-hover:text-amber-100 transition-colors">
                    {event.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-neutral-300 leading-relaxed text-balance">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

