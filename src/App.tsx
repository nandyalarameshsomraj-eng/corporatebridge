import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicCanvas } from './components/three/CanvasWrapper';
import { CinematicWorld, type PointerTarget } from './components/three/CinematicWorld';
import { HeroBridgeFallback } from './components/three/StaticFallbacks';
import { Navbar } from './components/Navbar';
import { SceneProgressRail } from './components/SceneProgressRail';
import { StoryOverlay } from './components/StoryOverlay';
import { Footer } from './components/Footer';
import { usePrefersReducedMotion } from './utils/webgl';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0, active: false });
  const [activeScene, setActiveScene] = useState(0);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  // Single coordinated GSAP ScrollTrigger timeline across the entire 7-scene journey
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const syncProgress = (p: number) => {
      const clamped = Math.min(1, Math.max(0, p));
      scrollProgressRef.current = clamped;

      const sceneIdx = Math.min(6, Math.floor(clamped * 7));
      setActiveScene((prev) => (prev === sceneIdx ? prev : sceneIdx));

      if (clamped >= 0.40 && clamped <= 0.62) {
        const local = (clamped - 0.40) / 0.22;
        const svcIdx = Math.min(4, Math.max(0, Math.floor(local * 5)));
        setActiveServiceIndex((prev) => (prev === svcIdx ? prev : svcIdx));
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => syncProgress(self.progress),
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative min-h-screen bg-[#F8F6F0] text-[#20231F]"
      >
        {/* Fixed Full-Screen Continuous 3D Architectural World */}
        <CinematicCanvas fallback={<HeroBridgeFallback />}>
          <CinematicWorld
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
          />
        </CinematicCanvas>

        {/* Fixed Luxury Navigation & Scene Rail */}
        <Navbar activeScene={activeScene} />
        <SceneProgressRail activeScene={activeScene} />

        {/* 7-Scene Scroll-Choreographed Story Overlay */}
        <main>
          <StoryOverlay activeServiceIndex={activeServiceIndex} />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
