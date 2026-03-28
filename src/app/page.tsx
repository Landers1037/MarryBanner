"use client";

import { useEffect, useState } from "react";
import RosePetals from "@/components/RosePetals";
import TextParticles from "@/components/TextParticles";

/**
 * 浪漫玫瑰花颜色库
 */
const ROSE_COLORS = [
  "#ff4d4d", "#ff1a1a", "#ffb3b3", "#ff66b2", "#ff99cc", 
  "#e6005c", "#ffb3c6", "#ff99b3", "#ff80a0", "#ffc0cb", "#ff69b4"
];

interface RoseDecoration {
  id: number;
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  width: number;
  rotate: number;
  blur: number;
  zIndex: number;
  color: string;
  delay: number;
}

/**
 * 具有层次感和光影过滤的逼真玫瑰花图标组件
 */
function RoseIcon({ color, className, style }: { color: string, className?: string, style?: React.CSSProperties }) {
  return (
    <svg className={className} style={{ color, ...style }} viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
      {/* 绿色枝叶 */}
      <path fill="#307D31" d="M56.81,85.29l21.86,0.17c0,0-1.74,5.65-3.18,7.87c-2.35,3.6-3.52,5.44-4.52,9.13 c-1.55,5.68-1.42,10.05-1.42,10.05s1.21-0.42,2.68,0c1.79,0.51,2.76,1.7,2.6,2.43c-0.15,0.65-2.14,0.21-3.52,1.59 c-1.09,1.09-1.51,3.02-1.68,4.27c-0.17,1.26-0.34,2.85-2.68,3.18c-2.35,0.34-5.86,0.59-6.62-0.59c-0.75-1.17-0.34-21.61-0.34-21.61 L56.81,85.29z"/>
      <path fill="#5C9823" d="M56.56,80.76c-0.42,0.75-10.32,2.53-10.32,2.53s-3.31,1.77-4.56,7.55 c-0.68,3.13-0.53,9.47-1.12,11.69c-0.84,3.18-4.36,5.03-4.19,5.78c0.17,0.75,3.24,0.7,5.61-0.34c5.36-2.35,6.3-7.21,8.04-11.39 c1.68-4.02,4.86-6.13,4.86-6.13s-0.75,2.92-0.43,6.14c0.27,2.77,1.14,6.3,0,9.73c-1.09,3.27-2.62,5.24-2.01,5.54 c0.46,0.22,5.92-0.33,8.1-5.11c2.41-5.28,2.58-9.61,4.02-12.71c1.59-3.43,4.62-4.89,4.62-4.89s2.15,1.26,4.78,4.94 c2.93,4.1,5.38,7.55,6.96,9.67c3.7,4.98,8.83,6.55,8.99,5.71c0.25-1.34-2.47-3.49-3.02-6.11c-1.35-6.45,0.5-9.54-1.03-14.49 c-2.2-7.15-7.39-7.28-9.19-7.62C76.25,81.19,56.56,80.76,56.56,80.76z"/>
      
      {/* 渐变花瓣，使用 filter brightness 保留 currentColor 的色相并赋予立体感 */}
      <path fill="currentColor" style={{ filter: 'brightness(0.4)' }} d="M47.31,44.34c-1.13-1.01-17.87-13.21-17.87-13.21l-0.25-7.42c0,0-4.1-7.75,0.62-13.52 c4.1-5.01,9.57-3.59,9.57-3.59s2.74-3.45,7.52-3.69c6.11-0.31,9.09,4.83,9.09,4.83l27.55,4.53l15.47,10.06c0,0,2.29-0.74,4.19,0.6 c1.98,1.39,1.33,4.31,1.11,5.62c-0.21,1.25-20.65,17.56-20.65,17.56l2.14,31.96l-7.14,7.97c0,0-1,0.98-3.05,1.24 c-1.19,0.15-2.72-0.33-2.72-0.33l-4.45-12.78L47.31,44.34z"/>
      <path fill="currentColor" style={{ filter: 'brightness(0.55)' }} d="M83.15,6.86l-3.72,0.28l-2.61,2.19l0.93,4.21c0,0,0.12,3.15-2.36,4.66 c-2.48,1.51-7.35,3.99-7.35,3.99l-3.36,5.56c0,0-2.16-0.71-5.68-2.52c-3.29-1.7-7.5-5.58-7.5-5.58l-7.53-0.51 c0,0-1.44-0.13-2.65,1.15c-1.74,1.86-1.12,5.8,2.29,9.41c3.28,3.47,10.38,7.7,11.96,8.87c1.58,1.17,3.99,2.67,5.36,3.44 c1.32,0.74,2.9,1.8,3.59,1.67c0.69-0.14,1.71-2.49,4.94-4.76c3.23-2.27,6.39-4.19,11.55-5.98c5.16-1.79,10.11-3.85,11.62-4.81 c1.51-0.96-0.55-7.49-2.41-11.48S83.28,6.45,83.15,6.86z"/>
      <path fill="currentColor" style={{ filter: 'brightness(0.85)' }} d="M65.07,23.98c-1.27,1.68-1.03,3.64-1.03,3.64s2.77,1.66,5.5,2.61c4.95,1.72,16.09,1.24,21.45-1.17 s7.98-4.49,8.8-7.01c0.96-2.96,1.76-8.94-4-13.55c-6.6-5.29-16.56-2.4-16.56-1.02s3.99,0.28,3.99,5.29s-4.4,8.04-8.87,8.66 C69.88,22.05,66.99,21.43,65.07,23.98z"/>
      <path fill="currentColor" style={{ filter: 'brightness(1.1)' }} d="M42.24,19.65c0,0-0.51-2.02,1.17-3.64c2.54-2.48,5.78-3.78,7.63-5.78s4.48-5.79,10.93-6.67 c9.56-1.31,15.74,2.27,17.12,6.67s-1.24,5.91-3.92,5.98c-2.68,0.07-4.17-1.19-9.08-0.34c-8.32,1.44-11.21,5.91-11.96,6.33 c-0.76,0.41-3.23-1.03-6.6-1.93C45.1,19.62,43.34,19.78,42.24,19.65z"/>
      <path fill="currentColor" style={{ filter: 'brightness(0.75)' }} d="M69.62,48.38c0,0,1.7-5.65,7.25-9.23c5.56-3.58,9.61-3.67,16.68-6.88s9.51-5.32,10.64-6.06 c1.16-0.76,2.21-1.45,3.02-0.12c0.52,0.86-0.38,4.38-2.77,7.8c-2.44,3.49-4.84,5.41-6.66,11.42c-2.41,7.93,2.22,15.14-2.72,27.88 c-1.6,4.12-5.35,7.89-8.84,10.34c-3.49,2.45-8.52,3-8.52,3s1.79-1.25,2.77-5.85c0.48-2.26,1.2-6.27,0.65-10.54 C79.55,57.93,69.62,48.38,69.62,48.38z"/>
      <path fill="currentColor" style={{ filter: 'brightness(0.95)' }} d="M31.74,46.68c0.12,2.68-1.14,12.43,0.49,20.26c1.28,6.16,7.62,17.05,19.49,20.25 c10.92,2.95,22.61-0.09,22.61-0.09s4.41-7.45,2.18-18.31c-2.43-11.84-14.26-20.64-27.9-27.38c-16.39-8.1-19.36-17.86-19.36-17.86 s-5.39-1.41-6.74,3.44C20.44,34.43,31.56,42.63,31.74,46.68z"/>        
    </svg>
  );
}

/**
 * 主页面组件
 */
export default function Home() {
  const [roses, setRoses] = useState<RoseDecoration[]>([]);

  useEffect(() => {
    const generated: RoseDecoration[] = [];
    let idCounter = 0;

    const addRose = (config: Partial<RoseDecoration>) => {
      generated.push({
        id: idCounter++,
        width: Math.random() * 50 + 50, // 缩小默认大小 50-100px
        rotate: Math.random() * 360,
        blur: Math.random() > 0.6 ? Math.random() * 1 : 0, 
        zIndex: Math.floor(Math.random() * 20) + 10,
        color: ROSE_COLORS[Math.floor(Math.random() * ROSE_COLORS.length)],
        delay: Math.random() * 2, // 0-2s 随机延迟出现
        ...config
      });
    };

    // 1. 底部密集大花簇 (约35朵)
    for (let i = 0; i < 35; i++) {
      addRose({
        left: `${(i / 34) * 110 - 5}vw`, 
        bottom: `${Math.random() * -8 - 2}vh`, 
        width: Math.random() * 60 + 70, // 底部稍微大点 70-130px
        rotate: Math.random() * 60 - 30, // -30 到 30度，花朵朝上
        zIndex: Math.floor(Math.random() * 10) + 30, 
      });
    }

    // 2. 顶部边缘花簇 (约25朵)
    for (let i = 0; i < 25; i++) {
      addRose({
        left: `${(i / 24) * 110 - 5}vw`,
        top: `${Math.random() * -6 - 2}vh`,
        width: Math.random() * 50 + 50, // 50-100px
        rotate: 180 + (Math.random() * 60 - 30), // 150到210度，使其花朵朝下、花柄朝上
        zIndex: Math.floor(Math.random() * 10) + 20,
      });
    }

    // 3. 左侧边缘 (约18朵)
    for (let i = 0; i < 18; i++) {
      addRose({
        left: `${Math.random() * -6 - 2}vw`,
        top: `${(i / 17) * 80 + 10}vh`,
        width: Math.random() * 40 + 50, // 50-90px
        rotate: 90 + (Math.random() * 60 - 30), // 60到120度，从左向右生长
      });
    }

    // 4. 右侧边缘 (约18朵)
    for (let i = 0; i < 18; i++) {
      addRose({
        right: `${Math.random() * -6 - 2}vw`,
        top: `${(i / 17) * 80 + 10}vh`,
        width: Math.random() * 40 + 50, // 50-90px
        rotate: -90 + (Math.random() * 60 - 30), // -120到-60度，从右向左生长
      });
    }

    // 5. 远景虚化点缀散落四周 (约10朵)
    for (let i = 0; i < 10; i++) {
      addRose({
        left: `${Math.random() * 100}vw`,
        top: `${Math.random() * 100}vh`,
        width: Math.random() * 30 + 30, // 30-60px
        blur: Math.random() * 1 + 4, // 4-9px 高斯模糊产生景深
        zIndex: Math.floor(Math.random() * 10),
      });
    }

    // 根据 zIndex 排序，确保大花在上面
    generated.sort((a, b) => a.zIndex - b.zIndex);
    setRoses(generated);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-rose-900 via-pink-800 to-rose-950">
      <RosePetals />
      <TextParticles />
      
      {/* 玫瑰花边缘满屏装饰 */}
      {roses.map((rose) => (
        <div
          key={rose.id}
          className="absolute animate-pop-in opacity-0 pointer-events-none"
          style={{
            left: rose.left,
            right: rose.right,
            top: rose.top,
            bottom: rose.bottom,
            width: `${rose.width}px`,
            height: `${rose.width}px`,
            zIndex: rose.zIndex,
            animationDelay: `${rose.delay}s`,
            animationFillMode: "forwards",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transform: `rotate(${rose.rotate}deg)`,
              filter: `blur(${rose.blur}px)`,
            }}
          >
            <RoseIcon color={rose.color} className="w-full h-full drop-shadow-2xl" />
          </div>
        </div>
      ))}
    </main>
  );
}
