import * as THREE from 'three';

/**
 * Shared reusable PBR materials strictly aligned to Corporate Bridge's
 * luxury architectural palette (no blue or cyan).
 */
export const bridgeMaterials = {
  champagneGold: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#C7A96E'),
    metalness: 0.92,
    roughness: 0.16,
    clearcoat: 0.5,
    clearcoatRoughness: 0.12,
    reflectivity: 1.0,
    envMapIntensity: 1.5,
  }),

  metallicGold: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D6BD8C'),
    metalness: 0.94,
    roughness: 0.14,
    clearcoat: 0.4,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.55,
  }),

  brushedGold: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#B89A62'),
    metalness: 0.86,
    roughness: 0.28,
    envMapIntensity: 1.25,
  }),

  emeraldGlass: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#174F40'),
    metalness: 0.06,
    roughness: 0.08,
    transmission: 0.58,
    thickness: 0.9,
    ior: 1.52,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    attenuationColor: new THREE.Color('#102C24'),
    attenuationDistance: 1.8,
    transparent: true,
    opacity: 0.94,
    envMapIntensity: 1.55,
  }),

  royalForest: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#123B2E'),
    metalness: 0.18,
    roughness: 0.24,
    clearcoat: 0.7,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.2,
  }),

  warmIvoryStone: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#EEE7D8'),
    metalness: 0.04,
    roughness: 0.58,
    envMapIntensity: 0.85,
  }),

  paleSandStone: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E8E0D2'),
    metalness: 0.05,
    roughness: 0.52,
    envMapIntensity: 0.85,
  }),

  goldCable: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#D6BD8C'),
    metalness: 0.9,
    roughness: 0.2,
    envMapIntensity: 1.35,
  }),
};
