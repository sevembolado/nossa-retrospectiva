/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Plane, Home, Heart, Compass } from "lucide-react";

interface FutureGoal {
  id: string;
  emoji: string;
  title: string;
  text: string;
  bgColor: string;
}

export default function FutureSection() {
  const goals: FutureGoal[] = [
    {
      id: "fg1",
      emoji: "✈️",
      title: "Viajar Juntos",
      text: "Conhecer novas capitais, nos perder em vielas antigas, tirar milhares de polaroids e carregar na bagagem lembranças de todas as partes do planeta.",
      bgColor: "bg-amber-500/10 border-amber-500/20"
    },
    {
      id: "fg2",
      emoji: "🏡",
      title: "Construir Nosso Lar",
      text: "Decorar nosso ninho fofo do nosso próprio jeitinho especial, preparar jantares juntos nas sextas à noite e ter um canto seguro chamado lar.",
      bgColor: "bg-blue-500/10 border-blue-500/20"
    },
    {
      id: "fg3",
      emoji: "💍",
      title: "Casar Com Você",
      text: "Dizer 'sim' debaixo das bênçãos do céu eterno, olhando nos seus olhos brilhando e prometendo te amar por todos os dias da minha vida terrestre.",
      bgColor: "bg-rose-500/10 border-rose-500/20"
    },
    {
      id: "fg4",
      emoji: "👴👵",
      title: "Envelhecer Ao Seu Lado",
      text: "Caminhar de mãos dadas mesmo com os cabelos brancos, relembrar de todas as loucuras que vivemos no passado e amar cada ruga do seu sorriso dócil.",
      bgColor: "bg-emerald-500/10 border-emerald-500/20"
    }
  ];

  return (
    <section
      id="future-plans-section"
      className="py-24 bg-gradient-to-b from-[#fdfbf7] via-rose-50/10 to-[#fdfbf7] relative z-20 px-4 text-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-rose-200/10 rounded-full filter blur-3xl pointer-events-none" />
      
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Section title header */}
        <div className="space-y-3">
          <span className="text-xs font-mono tracking-widest text-[#5c0f18] uppercase bg-rose-100/60 px-4 py-1.5 rounded-full inline-block border border-rose-200/40">
            Nossos Planos Futuros
          </span>

          <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#5c0f18]">
            O que Ainda Quero Viver Com Você
          </h2>

          <div className="w-16 h-0.5 bg-[#c4a25c] mx-auto opacity-70" />
          
          <p className="font-sans text-neutral-500 max-w-md mx-auto text-sm">
            O nosso presente é maravilhoso, mas desenhar o amanhã ao seu lado traz as melhores melodias para a minha vida:
          </p>
        </div>

        {/* Responsive Grid layout for cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {goals.map((goal, idx) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 80 }}
              className={`p-6 sm:p-8 rounded-2xl border bg-white/70 backdrop-blur-md shadow-sm hover:shadow-xl hover:scale-103 transition-all duration-300 text-left relative overflow-hidden group ${goal.bgColor}`}
            >
              {/* Subtle visual glow on header hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.03] group-hover:bg-[#5c0f18]/[0.02] rounded-full transition-colors duration-450 pointer-events-none" />

              <div className="flex items-start gap-4">
                
                {/* Big emoji header styled container */}
                <span className="text-4xl sm:text-5xl select-none filter drop-shadow">
                  {goal.emoji}
                </span>

                <div className="space-y-1">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-[#5c0f18]">
                    {goal.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-neutral-600 leading-relaxed">
                    {goal.text}
                  </p>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
