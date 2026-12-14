import { useEffect, useRef, useState } from 'react';

let cachedWebGLResult: boolean | null = null;

/**
 * Detects whether WebGL (WebGL2 or WebGL1) is available in the current browser.
 * Caches result to avoid creating extra contexts on repeated checks.
 */
export function isWebGLAvailable(): boolean {
  if (cachedWebGLResult !== null) return cachedWebGLResult;
  if (typeof window === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cachedWebGLResult = Boolean(gl && gl instanceof WebGLRenderingContext || gl instanceof WebGL2RenderingContext);
    // Explicitly lose context if supported so we don't leak a probe context
    const loseExt = gl && 'getExtension' in gl ? gl.getExtension('WEBGL_lose_context') : null;
    if (loseExt) loseExt.loseContext();
  } catch {
    cachedWebGLResult = false;
  }
  return cachedWebGLResult;
}

/**
 * Tracks OS-level prefers-reduced-motion media query.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Tracks whether viewport is compact/mobile for geometry & DPR optimization.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return isMobile;
}

/**
 * Observes element visibility so offscreen 3D canvases can pause rendering.
 */
export function useInViewPause(rootMargin = '180px') {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isVisible };
}
