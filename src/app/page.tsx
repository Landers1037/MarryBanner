"use client";

import { useEffect, useMemo, useState } from "react";
import RosePetals from "@/components/RosePetals";
import TextParticles from "@/components/TextParticles";

const ROSE_COLORS = ["#ff4d4d", "#ff1a1a", "#ffb3b3", "#ff66b2", "#ff99cc", "#e6005c"];
const ROSE_WIDTH_PX = 40;
const ROSE_GAP_PX = 16;
const CONTAINER_PADDING_X_PX = 16;

export default function Home() {
  const [roseCount, setRoseCount] = useState(1);

  useEffect(() => {
    const updateRoseCount = () => {
      const availableWidth = Math.max(window.innerWidth - CONTAINER_PADDING_X_PX * 2, ROSE_WIDTH_PX);
      const count = Math.floor((availableWidth + ROSE_GAP_PX) / (ROSE_WIDTH_PX + ROSE_GAP_PX));
      setRoseCount(Math.max(1, count));
    };

    updateRoseCount();
    window.addEventListener("resize", updateRoseCount);
    return () => window.removeEventListener("resize", updateRoseCount);
  }, []);

  const roses = useMemo(() => Array.from({ length: roseCount }), [roseCount]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-rose-950 via-pink-900 to-rose-900">
      <RosePetals />
      <TextParticles />
      <div className="absolute bottom-4 left-0 w-full z-20 pointer-events-none px-4 overflow-hidden h-24 flex items-end gap-4">
        {roses.map((_, i) => {
          const color = ROSE_COLORS[i % ROSE_COLORS.length];
          const delay = `${i * 0.15}s`;
          return (
            <div
              key={i}
              className="animate-pop-in opacity-0 shrink-0"
              style={{
                animationDelay: delay,
                animationFillMode: "forwards",
              }}
            >
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 80 C 50 80, 45 95, 48 100 C 52 95, 50 80, 50 80" stroke="#2e8b57" strokeWidth="3" fill="none" />
                <path d="M45 85 Q 35 80, 30 85 Q 40 90, 45 85" fill="#2e8b57" />
                <path d="M55 85 Q 65 80, 70 85 Q 60 90, 55 85" fill="#2e8b57" />
                <path d="M50 20 C 30 20, 20 40, 35 55 C 20 60, 30 80, 50 75 C 70 80, 80 60, 65 55 C 80 40, 70 20, 50 20 Z" fill={color} />
                <path d="M50 30 C 35 30, 30 45, 40 55 C 30 65, 45 75, 50 65 C 55 75, 70 65, 60 55 C 70 45, 65 30, 50 30 Z" fill="rgba(0,0,0,0.1)" />
                <path d="M50 40 C 40 40, 35 50, 45 55 C 40 60, 45 65, 50 60 C 55 65, 60 60, 55 55 C 65 50, 60 40, 50 40 Z" fill="rgba(255,255,255,0.2)" />
                <circle cx="50" cy="52" r="6" fill={color} />
              </svg>
            </div>
          );
        })}
      </div>
    </main>
  );
}
