/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Sparkles, Stars, CircleDot } from "lucide-react";

interface NightSkySectionProps {
  anniversaryDate: string;
}

export default function NightSkySection({ anniversaryDate }: NightSkySectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getFormattedDate = () => {
    try {
      const d = new Date(anniversaryDate);
      if (isNaN(d.getTime())) return "28.11.2025";
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      return `${day}.${month}.${year}`;
    } catch (e) {
      return "28.11.2025";
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Shooting star model interface
    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      angle: number;
    }

    const shootingStars: ShootingStar[] = [];
    const maxShootingStars = 4;

    // Sparkles cluster model interface
    interface Sparkle {
      x: number;
      y: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
    }

    const sparkles: Sparkle[] = [];

    // Resize observer to scale perfectly without breaking coordinates
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Spawn a shooting star periodically
    const spawnShootingStar = () => {
      if (shootingStars.length >= maxShootingStars) return;
      shootingStars.push({
        x: Math.random() * width,
        y: Math.random() * (height / 2),
        length: Math.random() * 80 + 50,
        speed: Math.random() * 8 + 4,
        opacity: 1,
        angle: Math.PI / 6 + Math.random() * (Math.PI / 10), // slanted downward path
      });
    };

    // Spawn sparkle dots
    const spawnSparkle = (x: number, y: number) => {
      sparkles.push({
        x,
        y,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? "#ffeaa7" : "#81ecec",
        alpha: 1,
        decay: Math.random() * 0.02 + 0.01,
      });
    };

    const interval = setInterval(spawnShootingStar, 4000);

    // Core Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw glowing nebulous celestial disc background representation in code
      const bgGradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        20,
        width / 2,
        height / 2,
        Math.max(width, height) / 2
      );
      bgGradient.addColorStop(0, "rgba(24, 15, 45, 0.45)");
      bgGradient.addColorStop(0.5, "rgba(10, 8, 25, 0.15)");
      bgGradient.addColorStop(1, "rgba(3, 2, 9, 0)");
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Render shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const star = shootingStars[i];
        
        ctx.beginPath();
        const grad = ctx.createLinearGradient(
          star.x,
          star.y,
          star.x - Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        grad.addColorStop(0, `rgba(255, 221, 166, ${star.opacity})`);
        grad.addColorStop(0.3, `rgba(244, 63, 94, ${star.opacity * 0.6})`);
        grad.addColorStop(1, "rgba(59, 130, 246, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.5;
        ctx.lineCap = "round";
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(
          star.x - Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        ctx.stroke();

        // Update positions
        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.opacity -= 0.015;

        // Spawn a subtle sprinkle path tail
        if (Math.random() > 0.4) {
          spawnSparkle(star.x - Math.random() * 20, star.y - Math.random() * 10);
        }

        // Garbage collect vanished stars
        if (star.opacity <= 0 || star.x > width || star.y > height) {
          shootingStars.splice(i, 1);
        }
      }

      // 3. Render and update sparkle track
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        sp.alpha -= sp.decay;
        if (sp.alpha <= 0) {
          sparkles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      id="night-sky-special-section"
      className="relative min-h-[500px] py-28 bg-[#030209] text-white flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Absolute Backdrop Starry Path Sky Layer */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
        
        {/* Constellation Golden Badge icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex bg-amber-500/10 p-4 rounded-full border border-amber-300/35 backdrop-blur-md mb-2 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
        >
          <Stars className="w-8 h-8 text-amber-200 animate-pulse" />
        </motion.div>

        {/* Cinematic Title "O céu naquela noite" */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-100"
        >
          O Céu Naquela Noite
        </motion.h2>

        {/* Elegant design break divider */}
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent mx-auto" />

        {/* Romantic quote text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-base md:text-2xl font-light italic text-[#ffd8aa] max-w-2xl leading-relaxed text-balance"
        >
          "Enquanto o universo seguia seu caminho majestoso e infinito, sem que ninguém soubesse, naquele exato dia a minha vida mudaria para sempre... Porque encontrei você."
        </motion.p>

        {/* Coordinates labels to capture the exact anniversary date sentiment */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="pt-6 flex items-center justify-center gap-6 font-mono text-[10px] tracking-widest text-neutral-400"
        >
          <div className="flex items-center gap-1.5">
            <CircleDot className="w-3 h-3 text-emerald-400" />
            <span>ALINHAMENTO: {getFormattedDate()}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>CONSTELAÇÃO DO AMOR</span>
          </div>
        </motion.div>

      </div>

      {/* Edge vignette blur */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#030209] to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030209] to-transparent pointer-events-none" />
    </section>
  );
}
