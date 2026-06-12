/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

interface TimerSectionProps {
  anniversaryDate: string;
}

export default function TimerSection({ anniversaryDate }: TimerSectionProps) {
  const [timePassed, setTimePassed] = useState({
    years: 0,
    months: 0,
    weeks: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totals: {
      years: 0,
      months: 0,
      weeks: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    },
  });

  useEffect(() => {
    const updateTimer = () => {
      // Parse anniversaryDate
      // If none, default to 2025-11-28 00:00:00 (Brasilia time, which is -3 offset)
      // Standard ISO parsing handles basic strings
      let start = new Date(anniversaryDate);
      if (isNaN(start.getTime())) {
        // Fallback
        start = new Date("2025-11-28T00:00:00");
      }

      const now = new Date();
      let diffMs = now.getTime() - start.getTime();

      // If the date is set in the future, show 0 or future counter
      const isFuture = diffMs < 0;
      if (isFuture) {
        diffMs = Math.abs(diffMs);
      }

      let d1 = start;
      let d2 = now;
      if (isFuture) {
        d1 = now;
        d2 = start;
      }

      // 1. Calculate Cumulative totals
      const secs = Math.floor(diffMs / 1000);
      const mins = Math.floor(secs / 60);
      const hrs = Math.floor(mins / 60);
      const dys = Math.floor(hrs / 24);
      const wks = Math.floor(dys / 7);
      
      let totalMonths = (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth());
      if (d2.getDate() < d1.getDate()) {
        totalMonths--;
      }
      const totalYears = parseFloat((diffMs / (1000 * 60 * 60 * 24 * 365.25)).toFixed(3));

      // 2. Precise Calendar breakdown (Years, Months, Weeks, Days, Hours, Minutes, Seconds)
      let years = d2.getFullYear() - d1.getFullYear();
      let months = d2.getMonth() - d1.getMonth();
      let days = d2.getDate() - d1.getDate();
      let hours = d2.getHours() - d1.getHours();
      let minutes = d2.getMinutes() - d1.getMinutes();
      let seconds = d2.getSeconds() - d1.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        // Find days in previous month
        const prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      // Convert days to weeks + residual days
      const weeks = Math.floor(days / 7);
      const residualDays = days % 7;

      setTimePassed({
        years: Math.max(0, years),
        months: Math.max(0, months),
        weeks: Math.max(0, weeks),
        days: Math.max(0, residualDays),
        hours: Math.max(0, hours),
        minutes: Math.max(0, minutes),
        seconds: Math.max(0, seconds),
        totals: {
          years: Math.max(0, totalYears),
          months: Math.max(0, totalMonths),
          weeks: Math.max(0, wks),
          days: Math.max(0, dys),
          hours: Math.max(0, hrs),
          minutes: Math.max(0, mins),
          seconds: Math.max(0, secs),
        },
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [anniversaryDate]);

  const cards = [
    { label: "Anos", val: timePassed.years, cumulative: `${timePassed.totals.years.toFixed(2)} anos` },
    { label: "Meses", val: timePassed.months, cumulative: `${timePassed.totals.months} meses` },
    { label: "Semanas", val: timePassed.weeks, cumulative: `${timePassed.totals.weeks} semanas` },
    { label: "Dias", val: timePassed.days, cumulative: `${timePassed.totals.days} dias` },
    { label: "Horas", val: timePassed.hours, cumulative: `${timePassed.totals.hours.toLocaleString()} horas` },
    { label: "Minutos", val: timePassed.minutes, cumulative: `${timePassed.totals.minutes.toLocaleString()} minutos` },
    { label: "Segundos", val: timePassed.seconds, cumulative: `${timePassed.totals.seconds.toLocaleString()} segundos` },
  ];

  return (
    <section id="relationship-timer-section" className="relative py-16 px-4 max-w-5xl mx-auto z-10">
      <div className="text-center mb-10">
        <span className="text-xs font-mono tracking-widest text-[#5c0f18] uppercase bg-red-100/60 px-3 py-1 rounded-full inline-block mb-3">
          Tempo Juntos • Totais Acumulados
        </span>
        <h2 id="timer-title" className="font-serif text-3xl md:text-4xl font-bold text-[#5c0f18] my-2 text-balance leading-tight">
          Cada segundo ao seu lado valeu a pena ❤️
        </h2>
        <p className="font-sans text-sm md:text-base text-neutral-600 max-w-lg mx-auto">
          Nosso amor está crescendo a cada milissegundo. Veja quanto tempo já compartilhamos de risos, carinhos e cumplicidade:
        </p>
      </div>

      {/* Timer Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 md:gap-4 justify-center">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`bg-[#fdfbf7] p-4 rounded-2xl border text-center relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
              card.label === "Segundos" ? "col-span-2 sm:col-span-1 border-rose-300/80 bg-rose-50/20" : "border-[#e3d5b8]"
            }`}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-[#5c0f18]/10" />
            
            <span className="text-[10px] md:text-xs font-mono text-neutral-400 uppercase tracking-widest block mb-1">
              {card.label}
            </span>

            <div className="flex items-baseline justify-center">
              <span className="text-3xl md:text-4xl font-serif font-black text-[#5c0f18] tracking-tight">
                {card.cumulative.split(" ")[0]}
              </span>
            </div>

            <span className="text-[10px] text-neutral-500 font-sans mt-2 block italic">
              {card.cumulative.split(" ").slice(1).join(" ")}
            </span>

            {/* Little heart pulsing symbol */}
            {card.label === "Segundos" && (
              <Heart className="w-4 h-4 text-rose-500 fill-current absolute -bottom-1 -right-1 opacity-20 pointer-events-none animate-ping" />
            )}
          </div>
        ))}
      </div>

      {/* Footer Info inside Counter */}
      <div className="mt-8 text-center bg-[#fbe9e7]/50 rounded-2xl p-4 max-w-xl mx-auto border border-[#debfa2]/30 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Heart className="w-5 h-5 text-rose-500 fill-current shrink-0 animate-bounce" />
        <span className="text-xs font-mono text-[#5c0f18] text-balance">
          Data inicial: {new Date(anniversaryDate).toLocaleDateString("pt-BR", {
            day: "numeric",
            month: "long",
            year: "numeric"
          })} às {new Date(anniversaryDate).toLocaleTimeString("pt-BR", { hour: '2-digit', minute: '2-digit' })} (Horário de Brasília)
        </span>
      </div>
    </section>
  );
}
