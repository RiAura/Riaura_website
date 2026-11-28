import * as THREE from 'three';

export function createBrainMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: 0x458b9f,
    metalness: 0.26,
    roughness: 0.36,
    clearcoat: 0.42,
    clearcoatRoughness: 0.26,
    emissive: 0x254f61,
    emissiveIntensity: 0.29,
  });
}
