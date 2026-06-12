/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

interface SeededHeart {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
  opacity: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<SeededHeart[]>([]);

  useEffect(() => {
    // Generate a fixed, stable set of floating hearts on mount to avoid infinite re-renders
    const generated: SeededHeart[] = Array.from({ length: 25 }, (_, i) => {
      const left = `${Math.random() * 100}%`;
      const size = Math.floor(Math.random() * 24) + 12; // 12px to 36px
      const delay = `${Math.random() * 12}s`;
      const duration = `${10 + Math.random() * 15}s`; // 10s to 25s
      const colors = [
        "text-pink-400",
        "text-red-400",
        "text-red-500",
        "text-rose-400",
        "text-amber-400/80", // goldish
        "text-[#5c0f18]/30", // delicate burgundy
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const opacity = parseFloat((0.2 + Math.random() * 0.4).toFixed(2));

      return { id: i, left, size, delay, duration, color, opacity };
    });

    setHearts(generated);
  }, []);

  return (
    <div id="ambient-hearts-container" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 animate-rise"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            opacity: heart.opacity,
          }}
        >
          <Heart
            className={heart.color}
            style={{
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              fill: "currentColor",
            }}
          />
        </div>
      ))}
    </div>
  );
}
