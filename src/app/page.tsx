import RosePetals from "@/components/RosePetals";
import TextParticles from "@/components/TextParticles";

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      {/* 玫瑰花瓣背景，z-index 为 0 */}
      <RosePetals />
      
      {/* 交互式文字粒子，z-index 为 10 */}
      <TextParticles />
      
      {/* 可以在这里添加额外的装饰或者提示文字 */}
      <div className="absolute bottom-10 left-0 w-full text-center z-20 pointer-events-none opacity-50">
        <p className="text-white text-sm font-light tracking-widest animate-pulse">
          移动鼠标或者触摸屏幕来与文字互动
        </p>
      </div>
    </main>
  );
}
