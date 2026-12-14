import { Component, type ReactNode, Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { isWebGLAvailable, useIsMobile } from '../../utils/webgl';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 0.8]}>
        {/* Overhead warm white architectural softbox */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFFDF8"
          position={[0, 6, -2]}
          scale={[14, 7, 1]}
          target={[0, 0, 0]}
        />
        {/* Metallic gold rim light */}
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#D6BD8C"
          position={[7, 2.5, 4]}
          scale={[7, 9, 1]}
          target={[0, 0, 0]}
        />
        {/* Soft champagne architectural fill (no blue/cyan) */}
        <Lightformer
          form="rect"
          intensity={1.3}
          color="#EEE7D8"
          position={[-7, 1.5, 3]}
          scale={[8, 6, 1]}
          target={[0, 0, 0]}
        />
        {/* Warm ivory floor bounce */}
        <Lightformer
          form="ring"
          intensity={0.9}
          color="#F8F6F0"
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={12}
        />
      </group>
    </Environment>
  );
}

interface CinematicCanvasProps {
  children: ReactNode;
  fallback: ReactNode;
}

export function CinematicCanvas({ children, fallback }: CinematicCanvasProps) {
  const webglSupported = useMemo(() => isWebGLAvailable(), []);
  const isMobile = useIsMobile();

  if (!webglSupported) {
    return <div className="fixed inset-0 z-0 pointer-events-none">{fallback}</div>;
  }

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-label="Corporate Bridge interactive 3D architectural world"
    >
      <CanvasErrorBoundary fallback={fallback}>
        <Canvas
          shadows={!isMobile}
          dpr={[1, isMobile ? 1.35 : 1.75]}
          frameloop="always"
          camera={{ position: [4.5, 3.8, 16.0], fov: 38, near: 0.1, far: 120 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
        >
          <color attach="background" args={['#F8F6F0']} />
          <fog attach="fog" args={['#F8F6F0', 12, 25]} />
          <Suspense fallback={null}>
            <StudioEnvironment />
            {children}
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
