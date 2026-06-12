/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Heart, Film, Calendar } from "lucide-react";
import { TimelineEvent } from "../types";

interface ChaptersSectionProps {
  partnerName: string;
  chapters: TimelineEvent[];
}

const getRomanNumeral = (num: number): string => {
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
  return roman[num - 1] || num.toString();
};

export default function ChaptersSection({ partnerName, chapters = [] }: ChaptersSectionProps) {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  if (!chapters || chapters.length === 0) {
    return null;
  }

  // Ensure index is within boundaries (protects against event deletions)
  const currentIndex = Math.max(0, Math.min(activeChapterIndex, chapters.length - 1));
  const activeChapter = chapters[currentIndex];

  const handleNext = () => {
    setActiveChapterIndex((prev) => (prev + 1) % chapters.length);
  };

  const handlePrev = () => {
    setActiveChapterIndex((prev) => (prev - 1 + chapters.length) % chapters.length);
  };

  const currentNumber = currentIndex + 1;
  const chapterSubTitle = `Capítulo ${getRomanNumeral(currentNumber)}`;


  return (
    <section
      id="chapters-section"
      className="relative h-screen min-h-[600px] w-full bg-black text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Cinematic Full viewport backdrop image with cross-fade animate */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeChapter.imageUrl}
            src={activeChapter.imageUrl}
            alt={activeChapter.title}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="w-full h-full object-cover select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        {/* Soft elegant gradient shadow overlay over background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05040a] via-black/40 to-black/70 pointer-events-none" />
      </div>

      {/* Top Header Information Indicator */}
      <div className="relative z-10 px-6 pt-8 max-w-7xl mx-auto w-full flex items-center justify-between text-xs font-mono text-neutral-400 tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>CAPÍTULOS DO AMOR</span>
        </div>
        <div className="flex items-center gap-1.5 text-neutral-300">
          <span className="text-amber-300 font-bold">{currentNumber}</span>
          <span>de</span>
          <span>{chapters.length}</span>
        </div>
      </div>

      {/* Main Core Section Content Body (Centered Title and Details) */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto w-full flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 text-center md:text-left"
          >
            {/* Elegant Subtitle with Badge and Icon */}
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <span className="text-xs md:text-sm font-mono tracking-widest text-amber-200 uppercase bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full backdrop-blur-md">
                {chapterSubTitle}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
                <Calendar className="w-3.5 h-3.5 text-rose-400" />
                {activeChapter.date}
              </span>
            </div>

            {/* Magnificent serif title */}
            <h2 className="font-serif text-4xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-amber-200">
              {activeChapter.title}
            </h2>

            {/* Glowing gold thin barrier line */}
            <div className="w-20 h-0.5 bg-gradient-to-r from-amber-400 to-transparent mx-auto md:mx-0" />

            {/* Beautiful romantic description */}
            <p className="font-sans text-sm md:text-lg text-neutral-200 max-w-2xl leading-relaxed text-balance text-left md:text-left">
              {activeChapter.description}
            </p>

            {/* Little decorative footer heart inside content */}
            <div className="flex items-center justify-center md:justify-start gap-2 text-rose-400 font-serif text-xs italic pt-1">
              <Heart className="w-4 h-4 fill-current animate-beat-slow" />
              <span>Sempre com você, {partnerName}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls / indicators */}
      <div className="relative z-10 px-6 pb-12 max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        
        {/* Progress Pagination circles tracker */}
        <div className="flex items-center justify-center gap-3">
          {chapters.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => setActiveChapterIndex(idx)}
              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                activeChapterIndex === idx 
                  ? "w-8 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" 
                  : "w-2 bg-neutral-600 hover:bg-neutral-400"
              }`}
              title={`Ir para capítulo ${idx + 1}`}
            />
          ))}
        </div>

        {/* Carousel Next Prev controls buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handlePrev}
            className="p-3.5 rounded-full border border-neutral-700 hover:border-amber-400/50 bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-neutral-300 hover:text-white"
            title="Capítulo Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:scale-95 transition-all text-black font-sans font-bold text-xs tracking-wider uppercase flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)]"
            title="Próximo Capítulo"
          >
            <span>Próximo Passo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Continuous cinematic bottom filmstrip overlay divider border */}
      <div className="absolute bottom-0 inset-x-0 h-1 flex pointer-events-none bg-repeating bg-gradient-to-r from-amber-500/20 via-transparent to-amber-500/20" />
    </section>
  );
}
