/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GalleryImage } from "../types";
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GallerySectionProps {
  images: GalleryImage[];
}

export default function GallerySection({ images }: GallerySectionProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(8); // Paginate to load beautifully, default 8

  const openLightbox = (index: number) => {
    setSelectedIdx(index);
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const navigateNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % images.length);
  };

  const navigatePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + images.length) % images.length);
  };

  // Keyboard navigation for elegance
  useState(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === "ArrowRight") navigateNext();
      if (e.key === "ArrowLeft") navigatePrev();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, images.length));
  };

  return (
    <section id="gallery-section" className="py-20 px-4 bg-[#fdfbf7] relative z-10 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs font-mono tracking-widest text-[#5c0f18] uppercase bg-rose-100/60 px-3 py-1 rounded-full inline-block mb-3">
          Nossa Galeria Virtual
        </span>
        <h2 id="gallery-title" className="font-serif text-3xl md:text-5xl font-bold text-[#5c0f18] my-2">
          Álbum de Memórias Felizes
        </h2>
        <div className="w-16 h-0.5 bg-[#c4a25c] mx-auto my-3" />
        <p className="font-sans text-neutral-600 max-w-md mx-auto text-sm md:text-base">
          Eternizando a doçura do nosso cotidiano. Cada clique conta uma história única que guardamos no coração:
        </p>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 mb-10">
        {images.slice(0, visibleCount).map((img, idx) => {
          const xOffset = idx % 2 === 0 ? -80 : 80;
          return (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, x: xOffset, scale: 0.92 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 85, damping: 16, delay: (idx % 2) * 0.05 }}
              className="group relative h-72 rounded-2xl overflow-hidden border border-[#e3d5b8] bg-[#fdfbf7] cursor-pointer shadow-sm hover:shadow-xl transition-all"
              onClick={() => openLightbox(idx)}
            >
            {/* Image photo */}
            <img
              src={img.url}
              alt={img.caption}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
              loading="lazy"
            />

            {/* Dark glass cover mask on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <span className="absolute top-3 right-3 text-white bg-white/20 p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all transform scale-75 group-hover:scale-100">
                <Maximize2 className="w-4 h-4" />
              </span>
              <Heart className="w-5 h-5 text-rose-500 fill-current mb-1.5 animate-pulse" />
              <p className="text-white font-serif text-sm font-semibold mb-0.5 md:mb-1">
                {img.caption}
              </p>
              <span className="text-[10px] text-neutral-300 font-mono">
                Imagem {idx + 1} de {images.length}
              </span>
            </div>

            {/* Inconspicuous caption on flat layout (mobile/tablet fallback) */}
            <div className="absolute bottom-2 left-2 z-10 bg-black/50 text-white text-[10px] py-0.5 px-2 rounded-md sm:hidden">
              {img.caption}
            </div>
          </motion.div>
        )})}
      </div>

      {/* Pagination controls */}
      {visibleCount < images.length && (
        <div className="text-center">
          <button
            id="btn-load-more-photos"
            onClick={loadMore}
            className="bg-[#5c0f18] hover:bg-neutral-800 text-white font-sans text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded-full transition-all flex items-center justify-center gap-2 mx-auto shadow hover:scale-105"
          >
            <ImageIcon className="w-4 h-4" />
            Carregar Mais Fotos ({images.length - visibleCount} restantes)
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <div
            id="photo-lightbox-modal"
            className="fixed inset-0 bg-neutral-950/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              id="btn-close-lightbox"
              onClick={closeLightbox}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all focus:outline-none"
              title="Fechar visualizador"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Nav Arrows */}
            <button
              id="btn-lightbox-prev"
              onClick={navigatePrev}
              className="absolute left-4 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all focus:outline-none hidden sm:flex items-center justify-center"
              title="Imagem anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              id="btn-lightbox-next"
              onClick={navigateNext}
              className="absolute right-4 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all focus:outline-none hidden sm:flex items-center justify-center"
              title="Próxima imagem"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main view item container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl w-full max-h-[80vh] flex flex-col items-center justify-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#fdfbf7] p-2 sm:p-3 rounded-2xl shadow-2xl max-w-full overflow-hidden border border-[#c4a25c]/35 flex flex-col">
                <img
                  src={images[selectedIdx].url}
                  alt={images[selectedIdx].caption}
                  className="max-w-full max-h-[60vh] object-contain rounded-xl"
                  referrerPolicy="no-referrer"
                />
                
                {/* Info Bar inside Modal */}
                <div className="pt-3 pb-1 px-2 flex items-center justify-between gap-4 text-neutral-800">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-600 fill-current animate-ping shrink-0" />
                    <p className="font-serif font-bold text-sm sm:text-base text-[#5c0f18] text-balance">
                      {images[selectedIdx].caption}
                    </p>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-neutral-500 shrink-0 uppercase bg-neutral-100 px-2.5 py-1 rounded-full">
                    {selectedIdx + 1} / {images.length}
                  </span>
                </div>
              </div>

              {/* Mobile Swipe Instructions */}
              <p className="text-white/60 text-[10px] font-sans text-center mt-3 sm:hidden">
                Toque nos lados ou use o teclado físico para navegar
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
