/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReasonToLove } from "../types";
import * as Icons from "lucide-react";
import { motion } from "motion/react";

interface ReasonsSectionProps {
  reasons: ReasonToLove[];
}

export default function ReasonsSection({ reasons }: ReasonsSectionProps) {
  // Helper to map string to actual Lucide component
  const renderIcon = (name: string) => {
    // Fallback if missing
    const LucideIcon = (Icons as any)[name] || Icons.Heart;
    return <LucideIcon className="w-6 h-6 text-[#5c0f18]" />;
  };

  return (
    <section id="reasons-section" className="py-20 bg-gradient-to-b from-pink-50/20 to-[#fdfbf7] relative z-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-[#5c0f18] uppercase bg-rose-100/60 px-3 py-1 rounded-full inline-block mb-3">
            Por você, tudo vale a pena
          </span>
          <h2 id="reasons-title" className="font-serif text-3xl md:text-5xl font-bold text-[#5c0f18] my-2">
            Motivos Pelos Quais Eu Te Amo ❤️
          </h2>
          <div className="w-16 h-0.5 bg-[#c4a25c] mx-auto my-3" />
          <p className="font-sans text-neutral-600 max-w-md mx-auto text-sm md:text-base">
            Se eu tentasse contar todas as razões pelas quais me apaixono todos os dias, a internet seria pequena demais. Aqui estão algumas das minhas favoritas:
          </p>
        </div>

        {/* Reason Cards Bento-like Grid */}
        <div id="reasons-grid-container" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-[#fdfbf7] p-6 rounded-2xl border border-[#e3d5b8] shadow-sm hover:shadow-xl hover:border-[#5c0f18] transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-100/10 rounded-bl-full pointer-events-none group-hover:bg-[#5c0f18]/5 transition-colors duration-500" />
              
              {/* Left trim line indicator */}
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-[#c4a25c]/30 group-hover:bg-[#5c0f18] transition-all" />

              {/* Icon slot */}
              <div className="w-12 h-12 bg-[#ffe3e3] rounded-xl flex items-center justify-center mb-4 border border-[#e8c39e] group-hover:scale-110 transition-transform shadow-sm">
                {renderIcon(reason.iconName)}
              </div>

              {/* Content heading & description */}
              <h3 className="font-serif text-[#5c0f18] font-bold text-lg md:text-xl mb-2">
                {reason.title}
              </h3>
              <p className="font-sans text-xs md:text-sm text-neutral-600 leading-relaxed text-balance">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
