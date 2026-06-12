/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { Heart, X, Sparkles, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  imageUrl: string;
}

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  tx: number;
  ty: number;
  delay: number;
  color: string;
}

interface RisingHeart {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
  rotate: number;
  delay: number;
  color: string;
}

export default function SurpriseModal({ isOpen, onClose, title, message, imageUrl }: SurpriseModalProps) {
  const [particles, setParticles] = useState<BurstHeart[]>([]);
  const [risingHearts, setRisingHearts] = useState<RisingHeart[]>([]);
  const [isClickAnimating, setIsClickAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Create a visual heart burst on open!
      const generated = Array.from({ length: 40 }, (_, i) => {
        // Angle + distance calculations for radial burst
        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 250;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 50; // offset upwards biased
        const size = 12 + Math.random() * 24;
        const delay = Math.random() * 0.15;
        const colors = [
          "text-red-500",
          "text-pink-500",
          "text-rose-500",
          "text-amber-400", // Gold shimmer
          "text-[#5c0f18]"
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];

        return {
          id: i,
          x: 0,
          y: 0,
          size,
          tx,
          ty,
          delay,
          color
        };
      });
      setParticles(generated);
    } else {
      setParticles([]);
      setRisingHearts([]);
      setIsClickAnimating(false);
    }
  }, [isOpen]);

  const handleEuTambemTeAmoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isClickAnimating) return;

    setIsClickAnimating(true);

    // Create hearts emerging right from near the button (approx. bottom-middle coordinates: x=0, y=200)
    const generated = Array.from({ length: 35 }, (_, i) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.1; // directed upwards
      const distance = 500 + Math.random() * 400; // floats high up
      const tx = Math.cos(angle) * distance + (Math.random() - 0.5) * 80;
      const ty = Math.sin(angle) * distance;
      const size = 14 + Math.random() * 24;
      const delay = Math.random() * 0.35; // staggered start
      const rotate = (Math.random() - 0.5) * 60;

      const colors = [
        "text-red-500",
        "text-pink-500",
        "text-rose-500",
        "text-red-600",
        "text-pink-400",
        "text-amber-400"
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];

      return {
        id: Date.now() + i,
        x: 0,
        y: 200, // starting approx 200px below vertical center (aligns with button location)
        tx,
        ty,
        size,
        rotate,
        delay,
        color
      };
    });

    setRisingHearts(generated);

    // Wait for animation to finish before closing
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="heart-surprise-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md overflow-hidden">
          
          {/* Burst Particles Engine Overlay */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{
                  x: p.tx,
                  y: p.ty,
                  scale: [0, 1.2, 0.7, 0],
                  opacity: [1, 1, 0.8, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: p.delay,
                  ease: "easeOut",
                }}
                className="absolute z-10"
              >
                <Heart
                  className={`${p.color}`}
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    fill: "currentColor"
                  }}
                />
              </motion.div>
            ))}

            {/* Rising Hearts directly from button press */}
            {risingHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{ x: h.x, y: h.y, scale: 0, opacity: 0 }}
                animate={{
                  x: h.tx,
                  y: h.ty,
                  scale: [0, 1.6, 1.3, 0.8, 0],
                  opacity: [0, 1, 1, 0.7, 0],
                  rotate: h.rotate
                }}
                transition={{
                  duration: 2.2,
                  delay: h.delay,
                  ease: "easeOut"
                }}
                className="absolute z-30"
              >
                <Heart
                  className={`${h.color}`}
                  style={{
                    width: `${h.size}px`,
                    height: `${h.size}px`,
                    fill: "currentColor"
                  }}
                />
              </motion.div>
            ))}

            {/* Glowing sparkle bubbles */}
            <div className="absolute w-96 h-96 bg-red-500/10 rounded-full filter blur-3xl animate-pulse pointer-events-none" />
          </div>

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="bg-[#fdfbf7] max-w-lg w-full rounded-3xl border border-[#c4a25c] shadow-2xl relative overflow-hidden flex flex-col focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Elegant Header with Crimson styling */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-[#5c0f18]" />

            {/* Close trigger bar */}
            <div className="p-4 flex justify-between items-center bg-rose-50/50 border-b border-rose-100">
              <span className="flex items-center gap-1 text-xs font-mono font-bold text-[#5c0f18] uppercase tracking-wide">
                <Sparkles className="w-4 h-4 text-rose-500 animate-spin" style={{ animationDuration: '6s' }} />
                Surpresa de Amor
              </span>
              <button
                id="btn-close-surprise"
                onClick={onClose}
                className="text-neutral-500 hover:text-[#5c0f18] p-1.5 rounded-full hover:bg-rose-100 transition-all font-sans cursor-pointer"
                title="Fechar surpresa"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="p-6 md:p-8 space-y-5 overflow-y-auto max-h-[75vh] scrollbar text-center">
              
              {/* Couple memory image inside proposal */}
              {imageUrl && (
                <div className="w-32 h-32 mx-auto rounded-full truncate border-4 border-double border-[#c4a25c] shadow-md overflow-hidden relative group">
                  <img
                    src={imageUrl}
                    alt="Surpresa"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 py-0.5 bg-black/40">
                    <Heart className="w-3 h-3 text-red-400 fill-current mx-auto animate-pulse" />
                  </div>
                </div>
              )}

              {/* Title Header */}
              <h3 id="surprise-greeting" className="font-serif text-2xl md:text-3xl font-black text-[#5c0f18] leading-tight mt-2 px-1">
                {title}
              </h3>

              {/* Decorative sparkle line divider */}
              <div className="flex items-center justify-center gap-2">
                <span className="h-0.5 w-12 bg-[#c4a25c]/30" />
                <Star className="w-3 h-3 text-yellow-500 fill-current animate-pulse" />
                <Heart className="w-4.5 h-4.5 text-red-500 fill-current" />
                <Star className="w-3 h-3 text-yellow-500 fill-current animate-pulse" />
                <span className="h-0.5 w-12 bg-[#c4a25c]/30" />
              </div>

              {/* Touching custom text paragraphs */}
              <p id="surprise-message" className="font-sans text-xs md:text-sm text-neutral-600 leading-relaxed text-balance text-left bg-rose-50/30 p-4 rounded-2xl border border-rose-100/40">
                {message}
              </p>

              {/* Visual cute couple stamps */}
              <div className="inline-flex gap-1.5 items-center justify-center p-2.5 bg-neutral-100/60 rounded-full font-mono text-[10px] text-[#5c0f18] border border-neutral-200">
                <Heart className="w-3 h-3 text-rose-500 fill-current" />
                <span>Feito com amor de mim para você</span>
                <Heart className="w-3 h-3 text-rose-500 fill-current" />
              </div>

              {/* Quick closing visual button */}
              <button
                id="btn-ok-close-surprise"
                onClick={handleEuTambemTeAmoClick}
                disabled={isClickAnimating}
                className="w-full md:w-3/4 mx-auto bg-[#5c0f18] hover:bg-neutral-800 text-white font-sans text-xs tracking-widest font-bold uppercase py-3.5 rounded-full shadow-lg transition-all hover:scale-103 mt-4 block disabled:opacity-85 disabled:scale-95 cursor-pointer relative overflow-hidden"
              >
                {isClickAnimating ? "Amor Enviado! ❤️" : "Eu também te amo! ❤️"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
