import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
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
 * Builds a clean, twist-free 3D arched deck BufferGeometry along a curve
 * using explicit world-up (0, 1, 0) rather than Frenet frames.
 */
function buildArchedDeckGeometry(
  curve: THREE.CatmullRomCurve3,
  halfWidth: number,
  halfHeight: number,
  segments: number
): THREE.BufferGeometry {
  const positions: number[] = [];
  const indices: number[] = [];
  const worldUp = new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3();
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();

  // 4 corners per cross-section: top-left, top-right, bottom-right, bottom-left
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const pt = curve.getPointAt(u);
    curve.getTangentAt(u, tangent).normalize();
    right.crossVectors(tangent, worldUp).normalize();
    up.crossVectors(right, tangent).normalize();

    const corners = [
      pt.clone().addScaledVector(right, -halfWidth).addScaledVector(up, halfHeight),
      pt.clone().addScaledVector(right, halfWidth).addScaledVector(up, halfHeight),
      pt.clone().addScaledVector(right, halfWidth).addScaledVector(up, -halfHeight),
      pt.clone().addScaledVector(right, -halfWidth).addScaledVector(up, -halfHeight),
    ];

    for (const c of corners) {
      positions.push(c.x, c.y, c.z);
    }
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 4;
    const b = (i + 1) * 4;
    // 4 faces around the rectangular deck cross-section
    for (let f = 0; f < 4; f++) {
      const fNext = (f + 1) % 4;
      indices.push(a + f, b + f, b + fNext);
      indices.push(a + f, b + fNext, a + fNext);
    }
  }

  // End caps
  indices.push(0, 2, 1, 0, 3, 2);
  const last = segments * 4;
  indices.push(last, last + 1, last + 2, last, last + 2, last + 3);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Single continuous 3D architectural world for Corporate Bridge.
 * Choreographs all 7 scroll-driven scenes along C2-continuous camera splines.
 */
export function CinematicWorld({ scrollProgressRef, pointerRef }: CinematicWorldProps) {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();

  // Refs for animated architectural groups
  const bridgeRootRef = useRef<THREE.Group>(null);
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
        t: 0.167, // Scene 2: Bridge Comes Alive (Close Detail Orbit)
        cam: new THREE.Vector3(-3.8, 1.45, 7.2 + zOff),
        look: new THREE.Vector3(0.0, 0.35, 0.0),
      },
      {
        t: 0.333, // Scene 3: Business Connections Vista
        cam: new THREE.Vector3(0.0, 4.3, 11.4 + zOff),
        look: new THREE.Vector3(0.0, 0.5, -0.3),
      },
      {
        t: 0.44, // Scene 4a: Services Entry (Business Consulting)
        cam: new THREE.Vector3(28.2, 2.0, 12.6 + zOff),
        look: new THREE.Vector3(28.8, 0.9, 4.0),
      },
      {
        t: 0.56, // Scene 4b: Services Sweep (Tech / Strategy)
        cam: new THREE.Vector3(39.8, 2.0, 12.6 + zOff),
        look: new THREE.Vector3(39.2, 0.9, 4.0),
      },
      {
        t: 0.667, // Scene 5: Industries Architectural District (towers framed left, card on right)
        cam: new THREE.Vector3(14.5, 3.2, -25.5 + zOff),
        look: new THREE.Vector3(15.2, 1.4, -36.0),
      },
      {
        t: 0.833, // Scene 6: Our Work Exhibition Monoliths (monoliths framed right, card on left)
        cam: new THREE.Vector3(-36.5, 2.1, -16.2 + zOff),
        look: new THREE.Vector3(-34.0, 1.2, -26.0),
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
    const span = 7.7;
    for (let i = 0; i <= 28; i++) {
      const t = (i / 28) * 2 - 1;
      const x = t * (span / 2);
      const y = 0.34 * (1 - t * t) - 0.12;
      deckPoints.push(new THREE.Vector3(x, y, 0));
    }
    const deckCurve = new THREE.CatmullRomCurve3(deckPoints);

    const deckGeo = buildArchedDeckGeometry(deckCurve, 0.52, 0.055, tubularSegments);

    const railLeftGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(deckPoints.map((p) => new THREE.Vector3(p.x, p.y + 0.06, 0.50))),
      tubularSegments,
      0.028,
      radialSegments,
      false
    );
    const railRightGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(deckPoints.map((p) => new THREE.Vector3(p.x, p.y + 0.06, -0.50))),
      tubularSegments,
      0.028,
      radialSegments,
      false
    );

    // Arches terminate directly inside the pier collars at x = ±3.55, y = -0.09, z = ±0.50
    const archLeftPoints: THREE.Vector3[] = [];
    const archRightPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 32; i++) {
      const t = (i / 32) * 2 - 1;
      const x = t * 3.55;
      const y = 2.0 * (1 - t * t) - 0.09;
      const inward = 0.18 * (1 - t * t);
      archLeftPoints.push(new THREE.Vector3(x, y, 0.50 - inward));
      archRightPoints.push(new THREE.Vector3(x, y, -0.50 + inward));
    }
    const archLeftCurve = new THREE.CatmullRomCurve3(archLeftPoints);
    const archRightCurve = new THREE.CatmullRomCurve3(archRightPoints);

    const archLeftGeo = new THREE.TubeGeometry(archLeftCurve, tubularSegments, 0.064, radialSegments, false);
    const archRightGeo = new THREE.TubeGeometry(archRightCurve, tubularSegments, 0.064, radialSegments, false);

    // Instanced suspension cables + crown cross-braces connecting twin arches
    const cableTransforms: THREE.Matrix4[] = [];
    const cablePairs = isMobile ? 14 : 20;
    const up = new THREE.Vector3(0, 1, 0);
    const mat = new THREE.Matrix4();
    const quat = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const dir = new THREE.Vector3();

    for (let i = 1; i < cablePairs; i++) {
      const u = 0.08 + (i / cablePairs) * 0.84;
      const deckPt = deckCurve.getPointAt(u);
      const pairs: [THREE.Vector3, THREE.Vector3][] = [
        [archLeftCurve.getPointAt(u), new THREE.Vector3(deckPt.x, deckPt.y + 0.04, deckPt.z + 0.50)],
        [archRightCurve.getPointAt(u), new THREE.Vector3(deckPt.x, deckPt.y + 0.04, deckPt.z - 0.50)],
      ];
      for (const [topPt, botPt] of pairs) {
        const len = topPt.distanceTo(botPt);
        if (len < 0.08) continue;
        mid.addVectors(topPt, botPt).multiplyScalar(0.5);
        dir.subVectors(topPt, botPt).normalize();
        quat.setFromUnitVectors(up, dir);
        scale.set(1, len, 1);
        mat.compose(mid, quat, scale);
        cableTransforms.push(mat.clone());
      }
    }

    // Horizontal crown tie-beams joining the two arches at the apex
    for (const u of [0.36, 0.5, 0.64]) {
      const pL = archLeftCurve.getPointAt(u);
      const pR = archRightCurve.getPointAt(u);
      const len = pL.distanceTo(pR);
      mid.addVectors(pL, pR).multiplyScalar(0.5);
      dir.subVectors(pL, pR).normalize();
      quat.setFromUnitVectors(up, dir);
      scale.set(1.8, len, 1.8);
      mat.compose(mid, quat, scale);
      cableTransforms.push(mat.clone());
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

    state.camera.position.lerpVectors(k0.cam, k1.cam, localT);
    lookAtVec.lerpVectors(k0.look, k1.look, localT);

    // Apply subtle bounded pointer parallax to camera
    state.camera.position.x += smoothPointer.current.x * 0.45;
    state.camera.position.y -= smoothPointer.current.y * 0.25;
    state.camera.lookAt(lookAtVec);

    // Keep entire bridge assembly locked together with subtle unified breathing
    if (bridgeRootRef.current) {
      bridgeRootRef.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.65) * 0.03;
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
      <ambientLight ref={ambientLightRef} intensity={0.52} color="#F8F5ED" />
      <directionalLight
        ref={keyLightRef}
        position={[7, 11, 8]}
        intensity={1.95}
        color="#FFF9EE"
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
      <directionalLight position={[-8, 5, -6]} intensity={0.85} color="#D8C9A9" />
      {/* Delicate golden-hour rim glow behind the metallic bridge */}
      <pointLight position={[0, 1.9, -4.5]} intensity={2.2} color="#FFDFA8" distance={18} />

      {/* ================= SCENE 1, 2, 7: MAIN ARCHITECTURAL BRIDGE ================= */}
      <group position={[0, 0, 0]}>
        <group ref={bridgeRootRef}>
          <mesh geometry={bridgeGeo.deckGeo} material={bridgeMaterials.emeraldGlass} castShadow receiveShadow />
          <mesh geometry={bridgeGeo.railLeftGeo} material={bridgeMaterials.champagneGold} castShadow />
          <mesh geometry={bridgeGeo.railRightGeo} material={bridgeMaterials.champagneGold} castShadow />

          <mesh geometry={bridgeGeo.archLeftGeo} material={bridgeMaterials.metallicGold} castShadow />
          <mesh geometry={bridgeGeo.archRightGeo} material={bridgeMaterials.metallicGold} castShadow />

          <instancedMesh
            ref={cablesRef}
            args={[bridgeGeo.cableUnitGeo, bridgeMaterials.goldCable, bridgeGeo.cableTransforms.length]}
          />

          {[-3.55, 3.55].map((xPos, idx) => (
            <group key={idx} position={[xPos, -0.36, 0]}>
              <mesh material={bridgeMaterials.warmIvoryStone} castShadow receiveShadow>
                <boxGeometry args={[0.68, 0.56, 1.38]} />
              </mesh>
              <mesh position={[0, 0.29, 0]} material={bridgeMaterials.champagneGold}>
                <boxGeometry args={[0.74, 0.07, 1.44]} />
              </mesh>
              <mesh position={[0, 0, 0]} material={bridgeMaterials.royalForest}>
                <boxGeometry args={[0.7, 0.14, 1.4]} />
              </mesh>
            </group>
          ))}

          {/* Central Architectural Ring */}
          <mesh position={[0, -0.14, 0]} rotation={[0, Math.PI / 2, 0]} material={bridgeMaterials.champagneGold}>
            <torusGeometry args={[0.42, 0.026, 12, 36]} />
          </mesh>
        </group>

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

      {/* ================= SCENE 4: OUR SERVICES WING (x = 28..40, z = 4) ================= */}
      <group ref={servicesGroupRef} position={[34, 0.8, 4]}>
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

        {/* 4. Business Development: Ascending Architectural Terraces (non-overlapping to prevent Z-fighting) */}
        <group position={[3, -0.2, 0]}>
          {[0, 1, 2, 3].map((step) => (
            <mesh
              key={step}
              position={[(step - 1.5) * 0.4, step * 0.28 - 0.35, 0]}
              material={step % 2 === 0 ? bridgeMaterials.warmIvoryStone : bridgeMaterials.champagneGold}
              castShadow
            >
              <boxGeometry args={[0.34, 0.24 + step * 0.26, 0.72 - step * 0.04]} />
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

      {/* ================= SCENE 5: INDUSTRIES DISTRICT (x = 12, z = -36) ================= */}
      <group ref={industriesGroupRef} position={[12, -0.6, -36]}>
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

      {/* ================= SCENE 6: OUR WORK EXHIBITION (x = -34, z = -26) ================= */}
      <group ref={workGroupRef} position={[-34, -0.4, -26]}>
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.69, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <shadowMaterial transparent opacity={0.18} color="#123D30" />
      </mesh>
    </>
  );
}
