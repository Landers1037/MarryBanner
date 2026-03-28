"use client";

import React, { useEffect, useRef } from 'react';

// 粉色系和玫瑰色系颜色数组
const PARTICLE_COLORS = [
  'rgba(255, 105, 180, 0.8)', // HotPink
  'rgba(255, 20, 147, 0.8)',  // DeepPink
  'rgba(219, 112, 147, 0.8)', // PaleVioletRed
  'rgba(255, 192, 203, 0.8)', // Pink
  'rgba(255, 182, 193, 0.8)', // LightPink
  'rgba(220, 20, 60, 0.8)',   // Crimson (玫瑰红)
  'rgba(199, 21, 133, 0.8)'   // MediumVioletRed
];

class Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  baseX: number;
  baseY: number;
  density: number;
  color: string;
  vx: number;
  vy: number;

  constructor(targetX: number, targetY: number, canvasWidth: number, canvasHeight: number) {
    this.targetX = targetX;
    this.targetY = targetY;
    this.baseX = targetX;
    this.baseY = targetY;
    
    // 初始位置随机打散，产生聚集效果
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    
    this.size = (Math.random() * 2 + 1) * 2; // 粒子大小增大一倍
    this.density = (Math.random() * 30) + 1;
    // 从颜色数组中随机选择颜色
    this.color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
    this.vx = 0;
    this.vy = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
  }

  update(mouse: { x: number; y: number; radius: number }) {
    // 鼠标排斥逻辑
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const forceDirectionX = dx / distance;
    const forceDirectionY = dy / distance;
    const maxDistance = mouse.radius;
    const force = (maxDistance - distance) / maxDistance;
    const directionX = forceDirectionX * force * this.density;
    const directionY = forceDirectionY * force * this.density;

    if (distance < mouse.radius) {
      this.vx -= directionX;
      this.vy -= directionY;
    } else {
      // 弹回目标位置
      if (this.x !== this.baseX) {
        const dxBase = this.x - this.baseX;
        this.vx -= dxBase / 10;
      }
      if (this.y !== this.baseY) {
        const dyBase = this.y - this.baseY;
        this.vy -= dyBase / 10;
      }
    }

    // 添加摩擦力
    this.vx *= 0.85;
    this.vy *= 0.85;

    this.x += this.vx;
    this.y += this.vy;
  }
}

export default function TextParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let particleArray: Particle[] = [];
    let animationFrameId: number;

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 50
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.x;
      mouse.y = event.y;
    };
    
    const handleTouchMove = (event: TouchEvent) => {
      mouse.x = event.touches[0].clientX;
      mouse.y = event.touches[0].clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchend', handleMouseLeave);

    let isInitialized = false;
    let startTime = 0;

    const init = () => {
      particleArray = [];
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // 在离屏或直接在画布上绘制文字获取像素数据
      ctx.fillStyle = 'white';
      
      // 根据屏幕大小调整字体，调大20% (之前是 /4，现在是 /3.33)
      const fontSize = Math.min(canvas.width / 3.25, 216);
      ctx.font = `normal ${fontSize}px "Dancing Script", cursive`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const text = "Marry ME";
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);

      const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 扫描像素数据，生成粒子
      // 步长决定粒子密度，步长越小越密
      const step = 6;
      for (let y = 0; y < textCoordinates.height; y += step) {
        for (let x = 0; x < textCoordinates.width; x += step) {
          const index = (y * textCoordinates.width + x) * 4;
          const alpha = textCoordinates.data[index + 3];
          if (alpha > 128) {
            particleArray.push(new Particle(x, y, canvas.width, canvas.height));
          }
        }
      }
      isInitialized = true;
      startTime = Date.now();
    };

    // 强制先加载字体再初始化
    const loadFontAndInit = async () => {
      try {
        const font = new FontFace('Dancing Script', 'url(/DancingScript-Regular.ttf)');
        await font.load();
        document.fonts.add(font);
        init();
      } catch (error) {
        console.error('Font loading failed:', error);
        // 如果字体加载失败，退回到默认字体初始化
        init();
      }
    };

    loadFontAndInit();

    window.addEventListener('resize', () => {
      if (isInitialized) {
        init();
      }
    });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particleArray.length; i++) {
        particleArray[i].update(mouse);
        particleArray[i].draw(ctx);
      }
      
      // 在渲染完主文本动画后，延迟2s以笔画书写方式绘制人名 DeltaV
      if (startTime > 0) {
        const elapsed = Date.now() - startTime;
        if (elapsed > 2000) {
          const mainFontSize = Math.min(canvas.width / 3.25, 216);
          const nameFontSize = Math.min(canvas.width / 5, 120);
          const yPos = canvas.height / 2 + mainFontSize / 2 + nameFontSize / 2 + 20;

          ctx.save();
          ctx.font = `normal ${nameFontSize}px "Dancing Script", cursive`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          const drawElapsed = elapsed - 2000;
          const drawDuration = 3000; // 3秒完成描边
          const progress = Math.min(drawElapsed / drawDuration, 1);

          // 使用虚线偏移实现笔画书写效果
          const maxDash = 4000;
          const dashOffset = maxDash * (1 - progress);

          ctx.setLineDash([maxDash, maxDash]);
          ctx.lineDashOffset = dashOffset;
          ctx.strokeStyle = 'rgba(255, 105, 180, 0.9)'; // 热粉色
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          ctx.shadowColor = 'rgba(255, 20, 147, 0.6)';
          ctx.shadowBlur = 10;

          ctx.strokeText("DeltaV", canvas.width / 2, yPos);

          // 描边完成后，渐渐填充颜色
          if (progress === 1) {
            const fillAlpha = Math.min((drawElapsed - drawDuration) / 1000, 1); // 1秒淡入
            if (fillAlpha > 0) {
              ctx.fillStyle = `rgba(255, 105, 180, ${fillAlpha})`;
              ctx.fillText("DeltaV", canvas.width / 2, yPos);
            }
          }

          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchend', handleMouseLeave);
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full z-10"
      style={{ touchAction: 'none' }}
    />
  );
}
