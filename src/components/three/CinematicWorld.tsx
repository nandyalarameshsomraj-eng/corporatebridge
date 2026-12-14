import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { bridgeMaterials } from './materials';
import { useIsMobile, usePrefersReducedMotion } from '../../utils/webgl';

export interface PointerTarget {
  x: number;
  y: number;
  active: boolean;
}

interface CinematicWorldProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<PointerTarget>;
}

/**
 * Single continuous 3D architectural world for Corporate Bridge.
 * Choreographs all 7 scroll-driven scenes along C2-continuous camera splines.
 */
export function CinematicWorld({ scrollProgressRef, pointerRef }: CinematicWorldProps) {
  const { camera } = useThree();
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();

  // Refs for animated architectural groups
  const archLeftRef = useRef<THREE.Mesh>(null);
  const archRightRef = useRef<THREE.Mesh>(null);
  const deckGroupRef = useRef<THREE.Group>(null);
  const piersGroupRef = useRef<THREE.Group>(null);
  const cablesRef = useRef<THREE.InstancedMesh>(null);
  const connectionsGroupRef = useRef<THREE.Group>(null);
  const servicesGroupRef = useRef<THREE.Group>(null);
  const industriesGroupRef = useRef<THREE.Group>(null);
  const workGroupRef = useRef<THREE.Group>(null);

  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);

  const dampedProgress = useRef(0);
  const smoothPointer = useRef({ x: 0, y: 0 });
  const lookAtVec = useMemo(() => new THREE.Vector3(), []);

  // 1. Exact scroll-synchronized 7-scene camera & lookAt keyframes
  const keyframes = useMemo(() => {
    const zOff = isMobile ? 2.6 : 0;

    return [
      {
        t: 0.0, // Scene 1: Wide Architectural Intro
        cam: new THREE.Vector3(4.2, 3.4, 15.2 + zOff),
        look: new THREE.Vector3(0.0, 0.35, 0.0),
      },
      {
        t: 0.16, // Scene 2: Bridge Comes Alive (Close Detail Orbit)
        cam: new THREE.Vector3(-3.8, 1.45, 7.2 + zOff),
        look: new THREE.Vector3(0.0, 0.35, 0.0),
      },
      {
        t: 0.32, // Scene 3: Business Connections Vista
        cam: new THREE.Vector3(0.0, 4.3, 11.4 + zOff),
        look: new THREE.Vector3(0.0, 0.5, -0.3),
      },
      {
        t: 0.44, // Scene 4a: Services Entry (Business Consulting)
        cam: new THREE.Vector3(12.2, 2.0, 4.6 + zOff),
        look: new THREE.Vector3(12.8, 0.9, -4.0),
      },
      {
        t: 0.58, // Scene 4b: Services Sweep (Tech / Strategy)
        cam: new THREE.Vector3(23.8, 2.0, 4.6 + zOff),
        look: new THREE.Vector3(23.2, 0.9, -4.0),
      },
      {
        t: 0.72, // Scene 5: Industries Architectural District
        cam: new THREE.Vector3(14.5, 3.4, -17.5 + zOff),
        look: new THREE.Vector3(12.0, 1.5, -28.0),
      },
      {
        t: 0.86, // Scene 6: Our Work Exhibition Monoliths
        cam: new THREE.Vector3(-23.5, 2.1, -14.2 + zOff),
        look: new THREE.Vector3(-26.0, 1.2, -24.0),
      },
      {
        t: 1.0, // Scene 7: Final Bridge Hero Return
        cam: new THREE.Vector3(0.0, 2.15, 11.8 + zOff),
        look: new THREE.Vector3(0.0, 0.45, 0.0),
      },
    ];
  }, [isMobile]);

  // 2. Main Architectural Bridge Geometry
  const bridgeGeo = useMemo(() => {
    const tubularSegments = isMobile ? 48 : 84;
    const radialSegments = isMobile ? 8 : 14;

    const deckPoints: THREE.Vector3[] = [];
    const span = 7.6;
    for (let i = 0; i <= 24; i++) {
      const t = (i / 24) * 2 - 1;
      const x = t * (span / 2);
      const y = 0.3 * (1 - t * t) - 0.12;
      const z = Math.sin(t * Math.PI * 0.5) * 0.16;
      deckPoints.push(new THREE.Vector3(x, y, z));
    }
    const deckCurve = new THREE.CatmullRomCurve3(deckPoints);

    const deckShape = new THREE.Shape();
    deckShape.moveTo(-0.54, -0.055);
    deckShape.lineTo(0.54, -0.055);
    deckShape.lineTo(0.49, 0.055);
    deckShape.lineTo(-0.49, 0.055);
    deckShape.closePath();

    const deckGeo = new THREE.ExtrudeGeometry(deckShape, {
      steps: tubularSegments,
      bevelEnabled: false,
      extrudePath: deckCurve,
    });

    const railLeftGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(deckPoints.map((p) => new THREE.Vector3(p.x, p.y + 0.06, p.z + 0.52))),
      tubularSegments,
      0.026,
      radialSegments,
      false
    );
    const railRightGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(deckPoints.map((p) => new THREE.Vector3(p.x, p.y + 0.06, p.z - 0.52))),
      tubularSegments,
      0.026,
      radialSegments,
      false
    );

    const archLeftPoints: THREE.Vector3[] = [];
    const archRightPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = (i / 28) * 2 - 1;
      const x = t * 3.25;
      const y = 1.92 * (1 - t * t) - 0.1;
      const inward = 0.25 * (1 - t * t);
      const zCurve = Math.sin(t * Math.PI * 0.5) * 0.15;
      archLeftPoints.push(new THREE.Vector3(x, y, 0.56 - inward + zCurve));
      archRightPoints.push(new THREE.Vector3(x, y, -0.56 + inward + zCurve));
    }
    const archLeftCurve = new THREE.CatmullRomCurve3(archLeftPoints);
    const archRightCurve = new THREE.CatmullRomCurve3(archRightPoints);

    const archLeftGeo = new THREE.TubeGeometry(archLeftCurve, tubularSegments, 0.064, radialSegments, false);
    const archRightGeo = new THREE.TubeGeometry(archRightCurve, tubularSegments, 0.064, radialSegments, false);

    // Instanced suspension cables
    const cableTransforms: THREE.Matrix4[] = [];
    const cablePairs = isMobile ? 12 : 18;
    const up = new THREE.Vector3(0, 1, 0);
    const mat = new THREE.Matrix4();
    const quat = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const dir = new THREE.Vector3();

    for (let i = 1; i < cablePairs; i++) {
      const u = 0.1 + (i / cablePairs) * 0.8;
      const pairs: [THREE.Vector3, THREE.Vector3][] = [
        [archLeftCurve.getPointAt(u), deckCurve.getPointAt(u).add(new THREE.Vector3(0, 0.05, 0.48))],
        [archRightCurve.getPointAt(u), deckCurve.getPointAt(u).add(new THREE.Vector3(0, 0.05, -0.48))],
      ];
      for (const [topPt, botPt] of pairs) {
        const len = topPt.distanceTo(botPt);
        if (len < 0.15) continue;
        mid.addVectors(topPt, botPt).multiplyScalar(0.5);
        dir.subVectors(topPt, botPt).normalize();
        quat.setFromUnitVectors(up, dir);
        scale.set(1, len, 1);
        mat.compose(mid, quat, scale);
        cableTransforms.push(mat.clone());
      }
    }

    const cableUnitGeo = new THREE.CylinderGeometry(0.011, 0.011, 1, 6);

    // Connection arcs for Scene 3
    const connectionArcs = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.8, 0.6, -2.8),
        new THREE.Vector3(-2.4, 2.1, -1.4),
        new THREE.Vector3(0.0, 1.75, 0.0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(4.8, 0.6, -2.8),
        new THREE.Vector3(2.4, 2.1, -1.4),
        new THREE.Vector3(0.0, 1.75, 0.0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.4, 0.5, 2.9),
        new THREE.Vector3(-2.2, 1.9, 1.5),
        new THREE.Vector3(0.0, 1.75, 0.0),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(4.4, 0.5, 2.9),
        new THREE.Vector3(2.2, 1.9, 1.5),
        new THREE.Vector3(0.0, 1.75, 0.0),
      ]),
    ].map((c) => new THREE.TubeGeometry(c, 32, 0.022, 8, false));

    return {
      deckGeo,
      railLeftGeo,
      railRightGeo,
      archLeftGeo,
      archRightGeo,
      cableUnitGeo,
      cableTransforms,
      connectionArcs,
    };
  }, [isMobile]);

  React.useLayoutEffect(() => {
    const mesh = cablesRef.current;
    if (!mesh) return;
    bridgeGeo.cableTransforms.forEach((m, idx) => mesh.setMatrixAt(idx, m));
    mesh.instanceMatrix.needsUpdate = true;
  }, [bridgeGeo]);

  React.useEffect(() => {
    return () => {
      bridgeGeo.deckGeo.dispose();
      bridgeGeo.railLeftGeo.dispose();
      bridgeGeo.railRightGeo.dispose();
      bridgeGeo.archLeftGeo.dispose();
      bridgeGeo.archRightGeo.dispose();
      bridgeGeo.cableUnitGeo.dispose();
      bridgeGeo.connectionArcs.forEach((g) => g.dispose());
    };
  }, [bridgeGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Smoothly damp scroll progress for buttery 60 FPS scrubbing
    const targetP = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    dampedProgress.current = reducedMotion
      ? targetP
      : THREE.MathUtils.damp(dampedProgress.current, targetP, 5.2, dt);

    const p = dampedProgress.current;

    // Smoothly damp pointer parallax
    const px = pointerRef.current.active && !reducedMotion ? pointerRef.current.x : 0;
    const py = pointerRef.current.active && !reducedMotion ? pointerRef.current.y : 0;
    smoothPointer.current.x = THREE.MathUtils.damp(smoothPointer.current.x, px, 3.5, dt);
    smoothPointer.current.y = THREE.MathUtils.damp(smoothPointer.current.y, py, 3.5, dt);

    // Evaluate exact scroll-synchronized camera & lookAt with smoothstep easing
    let k0 = keyframes[0];
    let k1 = keyframes[keyframes.length - 1];
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (p >= keyframes[i].t && p <= keyframes[i + 1].t) {
        k0 = keyframes[i];
        k1 = keyframes[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, k1.t - k0.t);
    const localT = THREE.MathUtils.smoothstep((p - k0.t) / span, 0, 1);

    camera.position.lerpVectors(k0.cam, k1.cam, localT);
    lookAtVec.lerpVectors(k0.look, k1.look, localT);

    // Apply subtle bounded pointer parallax to camera
    camera.position.x += smoothPointer.current.x * 0.45;
    camera.position.y -= smoothPointer.current.y * 0.25;
    camera.lookAt(lookAtVec);

    // Scene 1 -> 2: Bridge architectural assembly (separates slightly at p=0, locks cleanly by p=0.22)
    const assembleFactor = THREE.MathUtils.smoothstep(p, 0.02, 0.22);
    const spread = (1 - assembleFactor) * 0.35;

    if (archLeftRef.current) {
      archLeftRef.current.position.set(0, spread * 0.9, spread * 0.6);
    }
    if (archRightRef.current) {
      archRightRef.current.position.set(0, spread * 0.9, -spread * 0.6);
    }
    if (deckGroupRef.current) {
      deckGroupRef.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.65) * 0.035;
    }
    if (piersGroupRef.current) {
      piersGroupRef.current.position.y = -spread * 0.8;
    }

    // Scene 3: Business Connections rise smoothly (active around p=0.24..0.46)
    if (connectionsGroupRef.current) {
      const connRise =
        THREE.MathUtils.smoothstep(p, 0.22, 0.34) * (1 - THREE.MathUtils.smoothstep(p, 0.44, 0.56));
      connectionsGroupRef.current.position.y = THREE.MathUtils.lerp(-2.2, 0, connRise);
      connectionsGroupRef.current.scale.setScalar(0.65 + connRise * 0.35);
    }

    // Scene 4: Services sculptures gentle architectural rotation
    if (servicesGroupRef.current && !reducedMotion) {
      servicesGroupRef.current.children.forEach((child, idx) => {
        child.rotation.y = t * 0.18 + idx * 0.7;
      });
    }

    // Dynamic lighting intensity across the 7 scenes
    if (keyLightRef.current && ambientLightRef.current) {
      const introReveal = 0.75 + THREE.MathUtils.smoothstep(p, 0.0, 0.15) * 0.25;
      const goldenReturn = THREE.MathUtils.smoothstep(p, 0.85, 1.0) * 0.35;
      keyLightRef.current.intensity = 1.75 * introReveal + goldenReturn;
      ambientLightRef.current.intensity = 0.55 + goldenReturn * 0.25;
    }
  });

  return (
    <>
      <ambientLight ref={ambientLightRef} intensity={0.58} color="#FFFDF8" />
      <directionalLight
        ref={keyLightRef}
        position={[7, 11, 8]}
        intensity={1.9}
        color="#FFFDF8"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={35}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-8, 5, -6]} intensity={0.8} color="#D6BD8C" />

      {/* ================= SCENE 1, 2, 7: MAIN ARCHITECTURAL BRIDGE ================= */}
      <group position={[0, 0, 0]}>
        <group ref={deckGroupRef}>
          <mesh geometry={bridgeGeo.deckGeo} material={bridgeMaterials.emeraldGlass} castShadow receiveShadow />
          <mesh geometry={bridgeGeo.railLeftGeo} material={bridgeMaterials.champagneGold} castShadow />
          <mesh geometry={bridgeGeo.railRightGeo} material={bridgeMaterials.champagneGold} castShadow />
        </group>

        <mesh ref={archLeftRef} geometry={bridgeGeo.archLeftGeo} material={bridgeMaterials.metallicGold} castShadow />
        <mesh ref={archRightRef} geometry={bridgeGeo.archRightGeo} material={bridgeMaterials.metallicGold} castShadow />

        <instancedMesh
          ref={cablesRef}
          args={[bridgeGeo.cableUnitGeo, bridgeMaterials.goldCable, bridgeGeo.cableTransforms.length]}
        />

        <group ref={piersGroupRef}>
          {[-3.55, 3.55].map((xPos, idx) => (
            <group key={idx} position={[xPos, -0.36, idx === 0 ? -0.14 : 0.14]}>
              <mesh material={bridgeMaterials.warmIvoryStone} castShadow receiveShadow>
                <boxGeometry args={[0.64, 0.52, 1.38]} />
              </mesh>
              <mesh position={[0, 0.27, 0]} material={bridgeMaterials.champagneGold}>
                <boxGeometry args={[0.7, 0.06, 1.44]} />
              </mesh>
              <mesh position={[0, 0, 0]} material={bridgeMaterials.royalForest}>
                <boxGeometry args={[0.66, 0.14, 1.4]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Central Architectural Ring */}
        <mesh position={[0, -0.15, 0]} rotation={[0, Math.PI / 2, 0]} material={bridgeMaterials.champagneGold}>
          <torusGeometry args={[0.42, 0.026, 12, 36]} />
        </mesh>

        {/* Scene 3: Business Connections Pillars & Gold Arcs */}
        <group ref={connectionsGroupRef} position={[0, -2.2, 0]}>
          {[
            [-4.8, -2.8],
            [4.8, -2.8],
            [-4.4, 2.9],
            [4.4, 2.9],
          ].map(([px, pz], i) => (
            <group key={i} position={[px, 0, pz]}>
              <mesh position={[0, 0.2, 0]} material={bridgeMaterials.royalForest} castShadow>
                <cylinderGeometry args={[0.18, 0.24, 1.4, 16]} />
              </mesh>
              <mesh position={[0, 0.95, 0]} material={bridgeMaterials.metallicGold}>
                <octahedronGeometry args={[0.2, 0]} />
              </mesh>
            </group>
          ))}
          {bridgeGeo.connectionArcs.map((geo, i) => (
            <mesh key={i} geometry={geo} material={bridgeMaterials.goldCable} />
          ))}
        </group>
      </group>

      {/* ================= SCENE 4: OUR SERVICES WING (x = 12..24, z = -4) ================= */}
      <group ref={servicesGroupRef} position={[18, 0.8, -4]}>
        {/* 1. Business Consulting: Twin Cantilevered Balance Beams */}
        <group position={[-6, 0, 0]}>
          <mesh material={bridgeMaterials.royalForest} castShadow>
            <boxGeometry args={[0.35, 1.8, 0.35]} />
          </mesh>
          <mesh position={[0, 0.7, 0]} rotation={[0, 0, 0.18]} material={bridgeMaterials.metallicGold} castShadow>
            <boxGeometry args={[1.9, 0.14, 0.28]} />
          </mesh>
          <mesh position={[0, -0.85, 0]} material={bridgeMaterials.warmIvoryStone}>
            <cylinderGeometry args={[0.8, 0.9, 0.18, 24]} />
          </mesh>
        </group>

        {/* 2. Digital Solutions: Layered Emerald Glass & Gold Matrix */}
        <group position={[-3, 0, 0]}>
          {[-0.35, 0, 0.35].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0]} rotation={[0.25, idx * 0.4, 0]} material={bridgeMaterials.emeraldGlass}>
              <boxGeometry args={[1.2, 0.08, 1.2]} />
            </mesh>
          ))}
          <mesh material={bridgeMaterials.champagneGold}>
            <torusGeometry args={[0.85, 0.03, 12, 40]} />
          </mesh>
        </group>

        {/* 3. Technology Consulting: Geodesic Gold & Emerald Core */}
        <group position={[0, 0, 0]}>
          <mesh material={bridgeMaterials.emeraldGlass}>
            <icosahedronGeometry args={[0.72, 0]} />
          </mesh>
          <mesh material={bridgeMaterials.champagneGold}>
            <torusGeometry args={[1.05, 0.035, 12, 48]} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.4, 0]} material={bridgeMaterials.brushedGold}>
            <torusGeometry args={[1.05, 0.025, 10, 48]} />
          </mesh>
        </group>

        {/* 4. Business Development: Ascending Architectural Terraces */}
        <group position={[3, -0.2, 0]}>
          {[0, 1, 2, 3].map((step) => (
            <mesh
              key={step}
              position={[(step - 1.5) * 0.36, step * 0.28 - 0.35, 0]}
              material={step % 2 === 0 ? bridgeMaterials.warmIvoryStone : bridgeMaterials.champagneGold}
              castShadow
            >
              <boxGeometry args={[0.42, 0.22 + step * 0.25, 0.7]} />
            </mesh>
          ))}
        </group>

        {/* 5. Strategic Planning: Meridian Ring & Compass Spire */}
        <group position={[6, 0, 0]}>
          <mesh material={bridgeMaterials.champagneGold}>
            <torusGeometry args={[0.92, 0.04, 14, 48]} />
          </mesh>
          <mesh material={bridgeMaterials.royalForest}>
            <coneGeometry args={[0.28, 1.55, 4]} />
          </mesh>
        </group>
      </group>

      {/* ================= SCENE 5: INDUSTRIES DISTRICT (x = 12, z = -28) ================= */}
      <group ref={industriesGroupRef} position={[12, -0.6, -28]}>
        <mesh position={[0, -0.1, 0]} material={bridgeMaterials.paleSandStone} receiveShadow>
          <cylinderGeometry args={[5.8, 6.2, 0.22, 36]} />
        </mesh>
        {[
          { x: -2.4, z: 0.6, h: 3.4, w: 0.9, mat: bridgeMaterials.royalForest },
          { x: -0.8, z: -1.1, h: 4.5, w: 1.05, mat: bridgeMaterials.emeraldGlass },
          { x: 1.0, z: -0.4, h: 3.9, w: 0.95, mat: bridgeMaterials.warmIvoryStone },
          { x: 2.5, z: 0.8, h: 2.9, w: 0.85, mat: bridgeMaterials.champagneGold },
        ].map((tower, idx) => (
          <group key={idx} position={[tower.x, tower.h / 2, tower.z]}>
            <mesh material={tower.mat} castShadow receiveShadow>
              <boxGeometry args={[tower.w, tower.h, tower.w]} />
            </mesh>
            <mesh position={[0, tower.h / 2 + 0.06, 0]} material={bridgeMaterials.metallicGold}>
              <boxGeometry args={[tower.w + 0.08, 0.08, tower.w + 0.08]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ================= SCENE 6: OUR WORK EXHIBITION (x = -26, z = -24) ================= */}
      <group ref={workGroupRef} position={[-26, -0.4, -24]}>
        {[-3.2, 0, 3.2].map((xOff, idx) => (
          <group key={idx} position={[xOff, 0, idx === 1 ? -1.0 : 0.4]}>
            {/* Exhibition Plinth */}
            <mesh position={[0, 0.15, 0]} material={bridgeMaterials.warmIvoryStone} receiveShadow>
              <boxGeometry args={[1.9, 0.35, 1.5]} />
            </mesh>
            {/* Champagne Gold Frame */}
            <mesh position={[0, 1.45, 0]} material={bridgeMaterials.champagneGold} castShadow>
              <boxGeometry args={[1.45, 2.05, 0.14]} />
            </mesh>
            {/* Deep Emerald Glass Display Core */}
            <mesh position={[0, 1.45, 0]} material={bridgeMaterials.emeraldGlass}>
              <boxGeometry args={[1.22, 1.82, 0.2]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Seamless Ground Shadow Receiver (zero visible plane edges) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.68, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <shadowMaterial transparent opacity={0.12} color="#102C24" />
      </mesh>
    </>
  );
}
