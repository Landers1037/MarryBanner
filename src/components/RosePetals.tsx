"use client";

import React, { useEffect, useRef } from 'react';

class Petal {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  scale: number;
  canvasWidth: number;
  canvasHeight: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight - canvasHeight;
    this.z = Math.random() * 0.6 + 0.4; // 远近效果
    this.vx = (Math.random() - 0.5) * 1;
    this.vy = Math.random() * 2 + 1; // 掉落速度
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.05;
    this.scale = this.z * (Math.random() * 0.5 + 0.5); // 随机大小
    
    // 花瓣颜色，偏红/粉红
    const r = Math.floor(Math.random() * 55) + 200;
    const g = Math.floor(Math.random() * 50);
    const b = Math.floor(Math.random() * 80) + 50;
    this.color = `rgba(${r}, ${g}, ${b}, ${this.z})`;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;

    // 加上风的影响
    this.vx += (Math.random() - 0.5) * 0.1;
    // 限制水平速度
    if (this.vx > 2) this.vx = 2;
    if (this.vx < -2) this.vx = -2;

    // 如果掉出屏幕，重置到顶部
    if (this.y > this.canvasHeight + 50) {
      this.y = -50;
      this.x = Math.random() * this.canvasWidth;
    }
    // 左右出界也循环
    if (this.x > this.canvasWidth + 50) {
      this.x = -50;
    } else if (this.x < -50) {
      this.x = this.canvasWidth + 50;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.scale(this.scale, this.scale);

    ctx.fillStyle = this.color;
    ctx.beginPath();
    // 绘制一个类似花瓣的形状
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-15, -15, -15, 15, 0, 20);
    ctx.bezierCurveTo(15, 15, 15, -15, 0, 0);
    ctx.fill();

    ctx.restore();
  }
}

export default function RosePetals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const petals: Petal[] = [];
    const petalCount = 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < petalCount; i++) {
      petals.push(new Petal(canvas.width, canvas.height));
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (const petal of petals) {
        petal.update();
        petal.draw(ctx);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
}
