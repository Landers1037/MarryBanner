"use client";

import { useEffect, useMemo, useState } from "react";
import RosePetals from "@/components/RosePetals";
import TextParticles from "@/components/TextParticles";

/**
 * 玫瑰花颜色数组
 */
const ROSE_COLORS = ["#ff4d4d", "#ff1a1a", "#ffb3b3", "#ff66b2", "#ff99cc", "#e6005c"];
const ROSE_WIDTH_PX = 40;
const ROSE_GAP_PX = 16;
const CONTAINER_PADDING_X_PX = 16;

/**
 * 玫瑰花图标组件
 * @param props 包含玫瑰花颜色的属性对象
 */
function RoseIcon({ color }: { color: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <path fill="#2E8B57" d="M288 352v144c0 8.8-7.2 16-16 16s-16-7.2-16-16V352c0-8.8 7.2-16 16-16s16 7.2 16 16z"/>
      <path fill="#228B22" d="M272 384c-35.3 0-64 28.7-64 64 0 22 11.2 41.3 28.4 52.8-8.8 3.7-18.4 5.9-28.4 5.9-35.3 0-64-28.7-64-64s28.7-64 64-64c7.2 0 14.1 1.2 20.7 3.3C240.9 364.5 255.9 352 272 352s31.1 12.5 39.3 30.3c6.6-2.1 13.5-3.3 20.7-3.3 35.3 0 64 28.7 64 64s-28.7 64-64 64c-10 0-19.6-2.2-28.4-5.9C320.8 489.3 332 470 332 448c0-35.3-28.7-64-64-64z"/>
      <path fill={color} d="M272 352c-44.2 0-80-35.8-80-80 0-15.6 4.5-30.2 12.2-42.5C186.4 231.7 176 235.4 164.6 235.4c-48.6 0-88-39.4-88-88 0-20.6 7.1-39.6 19-54.8C75.2 87 64 71.4 64 54.1 64 24.2 88.2 0 118.1 0c15 0 28.5 6 38.3 15.8C166.2 6 179.7 0 194.7 0 224.6 0 248.8 24.2 248.8 54.1c0 14.2-5.5 27.2-14.5 36.9C244 87.7 257.6 85.3 272 85.3c48.6 0 88 39.4 88 88 0 18-5.5 34.8-14.9 48.7 13.5-6.8 28.9-10.7 45.3-10.7 48.6 0 88 39.4 88 88 0 20.6-7.1 39.6-19 54.8C468.8 366.4 480 382 480 399.3c0 29.9-24.2 54.1-54.1 54.1-15 0-28.5-6-38.3-15.8-9.8 9.8-23.3 15.8-38.3 15.8-29.9 0-54.1-24.2-54.1-54.1 0-14.2 5.5-27.2 14.5-36.9C299.8 355.7 286.2 352 272 352z"/>
      <path fill="rgba(0,0,0,0.15)" d="M272 170.7c-29.5 0-53.3 23.9-53.3 53.3 0 12.1 4 23.3 10.8 32.3C203.4 266.9 184.2 277.3 162.7 277.3c-23.6 0-42.7-19.1-42.7-42.7 0-9.8 3.3-18.8 8.8-26.1-9.3-5-19.8-7.8-31-7.8-23.6 0-42.7-19.1-42.7-42.7 0-9.6 3.2-18.4 8.5-25.5 7.9-10.5 20.4-17.2 34.6-17.2 14.1 0 26.6 6.7 34.6 17.2 5.3 7.1 8.5 15.9 8.5 25.5 0 23.6-19.1 42.7-42.7 42.7-4.2 0-8.2-.6-12-1.7 8.3 11 21.2 18.1 35.8 18.1 20 0 37-12.8 41.6-30.8 3.6-14.2 12.4-26 23.8-33.1C210.8 162 239.9 149.3 272 149.3c15.6 0 30.2 4.1 42.5 11.3C306.7 166.7 290 170.7 272 170.7z"/>
    </svg>
  );
}

/**
 * 主页面组件
 */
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
    <main className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-rose-900 via-pink-800 to-rose-950">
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
              <RoseIcon color={color} />
            </div>
          );
        })}
      </div>
    </main>
  );
}
