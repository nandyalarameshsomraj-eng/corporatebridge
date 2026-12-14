import * as THREE from 'three';

/**
 * Shared reusable PBR materials tuned for high contrast and realistic
 * architectural gallery reflections (no blue or cyan).
 */
export const bridgeMaterials = {
  champagneGold: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#B69A64'),
    metalness: 0.9,
    roughness: 0.19,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14,
    reflectivity: 1.0,
    envMapIntensity: 1.75,
  }),

  metallicGold: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#C8AD76'),
    metalness: 0.92,
    roughness: 0.16,
    clearcoat: 0.5,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.8,
  }),

  brushedGold: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#A68952'),
    metalness: 0.85,
    roughness: 0.28,
    envMapIntensity: 1.45,
  }),

  emeraldGlass: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#123D30'),
    metalness: 0.08,
    roughness: 0.08,
    transmission: 0.52,
    thickness: 0.95,
    ior: 1.52,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    attenuationColor: new THREE.Color('#0C2920'),
    attenuationDistance: 1.5,
    transparent: true,
    opacity: 0.95,
    envMapIntensity: 1.7,
  }),

  royalForest: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#183F33'),
    metalness: 0.2,
    roughness: 0.26,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.3,
  }),

  // Warm limestone tones with enough tonal separation from ivory backgrounds
  warmIvoryStone: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#DDD3C1'),
    metalness: 0.04,
    roughness: 0.66,
    envMapIntensity: 0.85,
  }),

  paleSandStone: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D3C7B2'),
    metalness: 0.05,
    roughness: 0.62,
    envMapIntensity: 0.85,
  }),

  exhibitionPlinth: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#DFD3BE'),
    metalness: 0.12,
    roughness: 0.36,
    envMapIntensity: 1.05,
  }),

  galleryBackdropPlane: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E8E1D5'),
    metalness: 0.02,
    roughness: 0.85,
    transparent: true,
    opacity: 0.42,
    envMapIntensity: 0.4,
  }),

  goldCable: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C9AF7A'),
    metalness: 0.9,
    roughness: 0.2,
    envMapIntensity: 1.55,
  }),
};
