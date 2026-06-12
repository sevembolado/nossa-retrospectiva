/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Quote } from "../types";
import { Quote as QuoteIcon, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface QuotesCarouselProps {
  quotes: Quote[];
}

export default function QuotesCarousel({ quotes }: QuotesCarouselProps) {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % quotes.length);
    }, 5000); // Rotate every 5 seconds
    return () => clearInterval(timer);
  }, [quotes.length]);

  return (
    <section id="quotes-carousel-section" className="py-16 bg-[#5c0f18] text-white overflow-hidden relative z-10 font-serif">
      {/* Decorative starry or warm background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#c92a2a_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        <QuoteIcon className="w-10 h-10 text-[#e8c39e] mb-6 opacity-80" />

        {/* Carousel Content */}
        <div className="h-32 sm:h-28 flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="px-2"
            >
              <blockquote id="quote-text" className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-balance leading-relaxed">
                "{quotes[currentIdx].text}"
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot page index indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {quotes.map((_, idx) => (
            <button
              key={idx}
              id={`quote-dot-${idx}`}
              onClick={() => setCurrentIdx(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentIdx ? "bg-[#e8c39e] scale-125 w-4" : "bg-white/40 hover:bg-white/70"
              }`}
              title={`Ver frase ${idx + 1}`}
            />
          ))}
        </div>
        
        <Heart className="w-4 h-4 text-rose-400 fill-current mt-6 animate-pulse" />
      </div>
    </section>
  );
}
