import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import heroBrainMesh from '../../data/hero-brain-mesh.json';

export type BrainVisualMode = 'neural' | 'particle' | 'anatomical';

interface HeroBrain3DProps {
  mode: BrainVisualMode;
  scrollProgress: number; // 0 to 1
  isHovered?: boolean;
  onHoverChange?: (hovered: boolean) => void;
  className?: string;
}

// Generate soft radial glow sprite texture in memory for cinematic bioluminescence
function createGlowSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.95)');
  gradient.addColorStop(0.45, 'rgba(255, 255, 255, 0.45)');
  gradient.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const HeroBrain3D: React.FC<HeroBrain3DProps> = ({
  mode,
  scrollProgress,
  isHovered: externalHovered,
  onHoverChange,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [internalHovered, setInternalHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isHovered = externalHovered !== undefined ? externalHovered : internalHovered;

  // Scene references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const brainGroupRef = useRef<THREE.Group | null>(null);

  // Drag-to-rotate references (Brain rotates ONLY on drag, NOT on hover)
  const dragStateRef = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    currentRotationX: 0.08,
    currentRotationY: 0,
    targetRotationX: 0.08,
    targetRotationY: 0,
  });

  // Group references
  const neuralMasterGroupRef = useRef<THREE.Group | null>(null);
  const particleMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const anatomicalMeshRef = useRef<THREE.Mesh | null>(null);
  const ambientParticlesRef = useRef<THREE.Points | null>(null);

  // Dynamic Fiber Tract Animation references
  const fiberTubesRef = useRef<THREE.Mesh[]>([]);
  const fiberPulsePointsRef = useRef<THREE.Points | null>(null);
  const fiberPulseColorsRef = useRef<Float32Array | null>(null);
  const fiberStreamPointsRef = useRef<THREE.Vector3[]>([]);

  const animStateRef = useRef({
    pulseSpeed: 1.0,
    targetPulseSpeed: 1.0,
    hoverBloom: 0,
    targetHoverBloom: 0,
    mode: mode,
    scrollProgress: scrollProgress,
    time: 0,
  });

  useEffect(() => {
    animStateRef.current.mode = mode;
  }, [mode]);

  useEffect(() => {
    animStateRef.current.scrollProgress = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    animStateRef.current.targetPulseSpeed = isHovered ? 2.5 : 1.0;
    animStateRef.current.targetHoverBloom = isHovered ? 1.0 : 0.0;
  }, [isHovered]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
    dragStateRef.current.isDragging = true;
    dragStateRef.current.startX = e.clientX;
    dragStateRef.current.startY = e.clientY;
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    // Only rotate when actively dragging with mouse down or touch
    if (dragStateRef.current.isDragging) {
      const deltaX = e.clientX - dragStateRef.current.startX;
      const deltaY = e.clientY - dragStateRef.current.startY;
      dragStateRef.current.startX = e.clientX;
      dragStateRef.current.startY = e.clientY;

      const sensitivity = 0.007;
      dragStateRef.current.targetRotationY += deltaX * sensitivity;
      dragStateRef.current.targetRotationX += deltaY * sensitivity;

      const maxPitch = Math.PI * 0.42;
      dragStateRef.current.targetRotationX = Math.max(-maxPitch, Math.min(maxPitch, dragStateRef.current.targetRotationX));
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (dragStateRef.current.isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (_) {}
      dragStateRef.current.isDragging = false;
      setIsDragging(false);
    }
  }, []);

  const handlePointerEnter = useCallback(() => {
    setInternalHovered(true);
    if (onHoverChange) onHoverChange(true);
  }, [onHoverChange]);

  const handlePointerLeave = useCallback((e: React.PointerEvent) => {
    setInternalHovered(false);
    if (onHoverChange) onHoverChange(false);
    if (dragStateRef.current.isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (_) {}
      dragStateRef.current.isDragging = false;
      setIsDragging(false);
    }
  }, [onHoverChange]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    rendererRef.current = renderer;

    // Atmospheric lighting tuned precisely for the translucent obsidian brain reference:
    // Cool, deep midnight base ambient
    const ambientLight = new THREE.AmbientLight(0x030a16, 1.8);
    scene.add(ambientLight);

    // Brilliant electric cyan rim lighting tracing the top gyral ridges and frontal contour
    const cyanRimLight = new THREE.DirectionalLight(0x00e5ff, 3.6);
    cyanRimLight.position.set(-4, 5, -2);
    scene.add(cyanRimLight);

    // Secondary cyan/sky-blue fill light from anterior
    const cyanFillLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    cyanFillLight.position.set(-2, 2, 4);
    scene.add(cyanFillLight);

    // Deep sapphire backlight giving subtle depth around the posterior cerebellum
    const blueBackLight = new THREE.DirectionalLight(0x1e3a8a, 2.2);
    blueBackLight.position.set(5, 1, -4);
    scene.add(blueBackLight);

    const brainGroup = new THREE.Group();
    scene.add(brainGroup);
    brainGroupRef.current = brainGroup;

    // -----------------------------------------------------------------
    // 1. ANATOMICAL BUFFER GEOMETRY WITH SMOOTH VERTEX NORMALS
    // -----------------------------------------------------------------
    const rawVerts = heroBrainMesh.vertices;
    const rawIndices = heroBrainMesh.indices;

    const brainGeometry = new THREE.BufferGeometry();
    brainGeometry.setAttribute('position', new THREE.Float32BufferAttribute(rawVerts, 3));
    brainGeometry.setIndex(rawIndices);
    brainGeometry.computeVertexNormals();

    const vertCount = rawVerts.length / 3;
    const normAttr = brainGeometry.attributes.normal;
    const positions: THREE.Vector3[] = [];
    const normals: THREE.Vector3[] = [];

    for (let i = 0; i < vertCount; i++) {
      positions.push(new THREE.Vector3(rawVerts[i * 3], rawVerts[i * 3 + 1], rawVerts[i * 3 + 2]));
      normals.push(new THREE.Vector3(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i)).normalize());
    }

    const glowTexture = createGlowSpriteTexture();

    // -----------------------------------------------------------------
    // 2. MASTER NEURAL SPECIMEN (Matches User Uploaded Reference Image)
    // -----------------------------------------------------------------
    const neuralMasterGroup = new THREE.Group();
    neuralMasterGroupRef.current = neuralMasterGroup;
    brainGroup.add(neuralMasterGroup);

    // 2A. Translucent Smoky Obsidian Glass Cortex
    // Non-metallic dielectric glass with clearcoat sheen and high transmission
    const smokyCortexMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#02060C'), // Deep obsidian midnight slate
      roughness: 0.16,
      metalness: 0.0, // Non-metallic glass prevents brassy reflection
      transmission: 0.70, // Allows internal tractography to shine through with depth
      thickness: 2.2,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.10,
      reflectivity: 0.95,
      depthWrite: true,
    });
    const cortexMesh = new THREE.Mesh(brainGeometry, smokyCortexMat);
    cortexMesh.renderOrder = 1;
    neuralMasterGroup.add(cortexMesh);

    // 2B. Gyral Surface Striation Filaments (Delicate cyan contour lines etched into gyri)
    const striationLines: number[] = [];
    const striationColors: number[] = [];
    const striationCol = new THREE.Color('#0e4566');

    for (let i = 0; i < positions.length; i += 2) {
      const p1 = positions[i];
      for (let j = i + 1; j < Math.min(i + 12, positions.length); j++) {
        const p2 = positions[j];
        const dist = p1.distanceTo(p2);
        if (dist > 0.03 && dist < 0.11 && Math.abs(p1.y - p2.y) < 0.045) {
          striationLines.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
          striationColors.push(
            striationCol.r, striationCol.g, striationCol.b,
            striationCol.r, striationCol.g, striationCol.b
          );
        }
      }
    }
    const striationGeo = new THREE.BufferGeometry();
    striationGeo.setAttribute('position', new THREE.Float32BufferAttribute(striationLines, 3));
    striationGeo.setAttribute('color', new THREE.Float32BufferAttribute(striationColors, 3));
    const striationMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.40,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const striationMesh = new THREE.LineSegments(striationGeo, striationMat);
    striationMesh.renderOrder = 2;
    neuralMasterGroup.add(striationMesh);

    // -----------------------------------------------------------------
    // 2C. RADIANT GOLDEN-AMBER TRACTOGRAPHY FIBER CANOPY
    // -----------------------------------------------------------------
    // In reference photo: A prominent, radiant fan of thick golden filaments sweeps
    // across the lateral surface of the right hemisphere, converging into a thick
    // brainstem cord that exits at the lower-right medulla.
    const fiberTubes: THREE.Mesh[] = [];
    fiberTubesRef.current = fiberTubes;

    const streamPoints: THREE.Vector3[] = [];
    fiberStreamPointsRef.current = streamPoints;

    // Define the primary anatomical tractography pathways matching the reference photo
    // Surface coordinates on visible right hemisphere (x: 0.85 to 1.35)
    interface PathwayDef {
      name: string;
      origin: THREE.Vector3;
      arcMid: THREE.Vector3;
      capsule: THREE.Vector3;
      pons: THREE.Vector3;
      medulla: THREE.Vector3;
      count: number;
      radius: number;
      baseColor: string;
    }

    const pathways: PathwayDef[] = [
      // 1. High Motor / Precentral gyrus streams (Top apex curving down)
      {
        name: 'motor_top',
        origin: new THREE.Vector3(1.05, 1.25, 0.05),
        arcMid: new THREE.Vector3(1.10, 0.65, -0.05),
        capsule: new THREE.Vector3(0.95, 0.05, -0.22),
        pons: new THREE.Vector3(0.82, -0.65, -0.45),
        medulla: new THREE.Vector3(0.68, -1.45, -0.68),
        count: 7,
        radius: 0.022,
        baseColor: '#FFD54F',
      },
      // 2. Somatosensory / Postcentral gyrus streams
      {
        name: 'sensory_top',
        origin: new THREE.Vector3(0.98, 1.15, -0.25),
        arcMid: new THREE.Vector3(1.05, 0.55, -0.25),
        capsule: new THREE.Vector3(0.92, -0.02, -0.26),
        pons: new THREE.Vector3(0.80, -0.68, -0.48),
        medulla: new THREE.Vector3(0.66, -1.48, -0.70),
        count: 6,
        radius: 0.020,
        baseColor: '#FFCA28',
      },
      // 3. Frontal operculum & Premotor streams (Sweeping from front-left)
      {
        name: 'frontal_premotor',
        origin: new THREE.Vector3(1.18, 0.60, 0.65),
        arcMid: new THREE.Vector3(1.15, 0.28, 0.32),
        capsule: new THREE.Vector3(0.98, 0.02, -0.12),
        pons: new THREE.Vector3(0.84, -0.62, -0.42),
        medulla: new THREE.Vector3(0.70, -1.42, -0.66),
        count: 7,
        radius: 0.021,
        baseColor: '#FFA726',
      },
      // 4. Parietal-Occipital / Visual-Spatial Radiations (Sweeping from back-right)
      {
        name: 'parietal_temporal',
        origin: new THREE.Vector3(1.08, 0.35, -0.75),
        arcMid: new THREE.Vector3(1.12, -0.05, -0.55),
        capsule: new THREE.Vector3(0.94, -0.20, -0.38),
        pons: new THREE.Vector3(0.78, -0.72, -0.52),
        medulla: new THREE.Vector3(0.65, -1.50, -0.72),
        count: 6,
        radius: 0.019,
        baseColor: '#FF9800',
      },
      // 5. Dense Central Corticospinal Cord (Thick incandescent trunk)
      {
        name: 'corticospinal_trunk',
        origin: new THREE.Vector3(1.02, 0.40, -0.15),
        arcMid: new THREE.Vector3(0.98, 0.05, -0.25),
        capsule: new THREE.Vector3(0.90, -0.30, -0.35),
        pons: new THREE.Vector3(0.78, -0.80, -0.52),
        medulla: new THREE.Vector3(0.66, -1.55, -0.72),
        count: 8,
        radius: 0.028,
        baseColor: '#FF6D00',
      },
    ];

    const fiberGroup = new THREE.Group();
    fiberGroup.renderOrder = 10;
    neuralMasterGroup.add(fiberGroup);

    pathways.forEach((pathway) => {
      for (let k = 0; k < pathway.count; k++) {
        // Organic jitter around the pathway waypoints
        const jx = (Math.random() - 0.5) * 0.14;
        const jy = (Math.random() - 0.5) * 0.12;
        const jz = (Math.random() - 0.5) * 0.14;

        const p0 = pathway.origin.clone().add(new THREE.Vector3(jx * 1.5, jy * 1.5, jz * 1.5));
        const p1 = pathway.arcMid.clone().add(new THREE.Vector3(jx * 1.2, jy * 0.8, jz * 1.0));
        const p2 = pathway.capsule.clone().add(new THREE.Vector3(jx * 0.8, jy * 0.6, jz * 0.8));
        const p3 = pathway.pons.clone().add(new THREE.Vector3(jx * 0.6, jy * 0.5, jz * 0.6));
        const p4 = pathway.medulla.clone().add(new THREE.Vector3(jx * 0.5, jy * 0.8 - k * 0.03, jz * 0.5));

        const spline = new THREE.CatmullRomCurve3([p0, p1, p2, p3, p4]);
        const tubeRadius = pathway.radius * (0.8 + Math.random() * 0.4);
        const tubeGeo = new THREE.TubeGeometry(spline, 28, tubeRadius, 6, false);

        // Glowing emissive material with additive glow
        const tubeMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(pathway.baseColor),
          emissive: new THREE.Color(pathway.baseColor),
          emissiveIntensity: 3.2,
          roughness: 0.2,
          metalness: 0.1,
          transparent: true,
          opacity: 0.95,
        });

        const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
        fiberGroup.add(tubeMesh);
        fiberTubes.push(tubeMesh);

        // Sample points along spline for action potential pulses
        const pts = spline.getPoints(24);
        pts.forEach((pt) => streamPoints.push(pt));
      }
    });

    // 2D. Real-time Action Potential Pulses Traveling Down Fibers
    const pulseCount = streamPoints.length;
    const pulseCoords = new Float32Array(pulseCount * 3);
    const pulseColors = new Float32Array(pulseCount * 3);

    for (let i = 0; i < pulseCount; i++) {
      pulseCoords[i * 3] = streamPoints[i].x;
      pulseCoords[i * 3 + 1] = streamPoints[i].y;
      pulseCoords[i * 3 + 2] = streamPoints[i].z;

      // Bright white-gold core
      pulseColors[i * 3] = 1.0;
      pulseColors[i * 3 + 1] = 0.95;
      pulseColors[i * 3 + 2] = 0.75;
    }

    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulseCoords, 3));
    pulseGeo.setAttribute('color', new THREE.BufferAttribute(pulseColors, 3));
    fiberPulseColorsRef.current = new Float32Array(pulseColors);

    const pulseMat = new THREE.PointsMaterial({
      size: 0.12,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    pulsePoints.renderOrder = 15;
    fiberPulsePointsRef.current = pulsePoints;
    neuralMasterGroup.add(pulsePoints);

    // 2E. Bioluminescent Synaptic Star Nodes (Sparkling Over Whole Cortex)
    const starCount = 2400;
    const starCoords = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const starCyan = new THREE.Color('#00E5FF');
    const starSky = new THREE.Color('#38BDF8');
    const starAmber = new THREE.Color('#FFB300');
    const starGold = new THREE.Color('#FFD54F');
    const starWhite = new THREE.Color('#FFFFFF');

    for (let i = 0; i < starCount; i++) {
      const idx = i % positions.length;
      const p = positions[idx].clone();
      const n = normals[idx];
      // Float just above cortex surface
      p.addScaledVector(n, 0.03 + Math.random() * 0.025);

      starCoords[i * 3] = p.x;
      starCoords[i * 3 + 1] = p.y;
      starCoords[i * 3 + 2] = p.z;

      const rand = Math.random();
      let c: THREE.Color;
      if (rand < 0.44) c = starCyan;
      else if (rand < 0.64) c = starSky;
      else if (rand < 0.82) c = starAmber;
      else if (rand < 0.92) c = starGold;
      else c = starWhite;

      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.075,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    starPoints.renderOrder = 11;
    neuralMasterGroup.add(starPoints);

    // 2F. Major Focal Synaptic Hubs with Glowing Halos
    const hubCount = 140;
    const hubCoords = new Float32Array(hubCount * 3);
    const hubColors = new Float32Array(hubCount * 3);

    for (let i = 0; i < hubCount; i++) {
      const idx = Math.floor(Math.random() * positions.length);
      const p = positions[idx].clone();
      const n = normals[idx];
      p.addScaledVector(n, 0.045);

      hubCoords[i * 3] = p.x;
      hubCoords[i * 3 + 1] = p.y;
      hubCoords[i * 3 + 2] = p.z;

      const c = Math.random() < 0.55 ? starCyan : starGold;
      hubColors[i * 3] = c.r;
      hubColors[i * 3 + 1] = c.g;
      hubColors[i * 3 + 2] = c.b;
    }

    const hubGeo = new THREE.BufferGeometry();
    hubGeo.setAttribute('position', new THREE.BufferAttribute(hubCoords, 3));
    hubGeo.setAttribute('color', new THREE.BufferAttribute(hubColors, 3));

    const hubMat = new THREE.PointsMaterial({
      size: 0.16,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const hubPoints = new THREE.Points(hubGeo, hubMat);
    hubPoints.renderOrder = 12;
    neuralMasterGroup.add(hubPoints);

    // 2G. Dissolving Brainstem Tip Particle Spray at Anatomical Medulla
    const sprayCount = 520;
    const sprayCoords = new Float32Array(sprayCount * 3);
    const sprayColors = new Float32Array(sprayCount * 3);

    for (let i = 0; i < sprayCount; i++) {
      const r = Math.random() * 0.28;
      const theta = Math.random() * Math.PI * 2;
      const x = 0.66 + r * Math.cos(theta);
      const y = -1.50 - Math.random() * 0.75;
      const z = -0.70 + r * Math.sin(theta);

      sprayCoords[i * 3] = x;
      sprayCoords[i * 3 + 1] = y;
      sprayCoords[i * 3 + 2] = z;

      const c = Math.random() < 0.60 ? starCyan : starAmber;
      sprayColors[i * 3] = c.r;
      sprayColors[i * 3 + 1] = c.g;
      sprayColors[i * 3 + 2] = c.b;
    }

    const sprayGeo = new THREE.BufferGeometry();
    sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayCoords, 3));
    sprayGeo.setAttribute('color', new THREE.BufferAttribute(sprayColors, 3));

    const sprayMat = new THREE.PointsMaterial({
      size: 0.06,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprayPoints = new THREE.Points(sprayGeo, sprayMat);
    sprayPoints.renderOrder = 14;
    neuralMasterGroup.add(sprayPoints);

    // -----------------------------------------------------------------
    // 3. VARIATION B: PARTICLE BRAIN (Instanced Triangular Particles)
    // -----------------------------------------------------------------
    const s = 0.042;
    const triangleGeo = new THREE.BufferGeometry();
    const triVerts = new Float32Array([
      -s, -s * 0.577, 0,
       s, -s * 0.577, 0,
       0,  s * 1.155, 0,
    ]);
    triangleGeo.setAttribute('position', new THREE.BufferAttribute(triVerts, 3));
    triangleGeo.computeVertexNormals();

    const particleMat = new THREE.MeshStandardMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
      roughness: 0.25,
      metalness: 0.35,
    });

    const instancedMesh = new THREE.InstancedMesh(triangleGeo, particleMat, positions.length);
    const dummy = new THREE.Object3D();
    const palette = [
      new THREE.Color('#FFB000'),
      new THREE.Color('#8057FF'),
      new THREE.Color('#00D6D6'),
      new THREE.Color('#FFFFFF'),
    ];

    for (let i = 0; i < positions.length; i++) {
      dummy.position.copy(positions[i]);
      dummy.lookAt(positions[i].clone().add(normals[i]));
      dummy.rotation.z = Math.random() * Math.PI * 2;
      const scale = 0.6 + Math.random() * 0.8;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();

      instancedMesh.setMatrixAt(i, dummy.matrix);
      const color = palette[Math.floor(Math.random() * palette.length)];
      instancedMesh.setColorAt(i, color);
    }
    instancedMesh.instanceMatrix.needsUpdate = true;
    if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;
    instancedMesh.visible = false;
    brainGroup.add(instancedMesh);
    particleMeshRef.current = instancedMesh;

    // -----------------------------------------------------------------
    // 4. VARIATION A: ANATOMICAL BRAIN (Sandalwood Organic Specimen)
    // -----------------------------------------------------------------
    const anatMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#DEC0A6'),
      roughness: 0.55,
      metalness: 0.08,
      transparent: true,
      opacity: 0.0,
    });
    const anatMesh = new THREE.Mesh(brainGeometry, anatMat);
    anatMesh.visible = false;
    brainGroup.add(anatMesh);
    anatomicalMeshRef.current = anatMesh;

    // -----------------------------------------------------------------
    // 5. AMBIENT BACKGROUND STAR DUST (Deep Space Floating Particles)
    // -----------------------------------------------------------------
    const ambCount = 380;
    const ambCoords = new Float32Array(ambCount * 3);
    const ambColors = new Float32Array(ambCount * 3);

    for (let i = 0; i < ambCount; i++) {
      ambCoords[i * 3] = (Math.random() - 0.5) * 10;
      ambCoords[i * 3 + 1] = (Math.random() - 0.5) * 8;
      ambCoords[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;

      const c = Math.random() < 0.4 ? starCyan : Math.random() < 0.7 ? starAmber : starWhite;
      ambColors[i * 3] = c.r;
      ambColors[i * 3 + 1] = c.g;
      ambColors[i * 3 + 2] = c.b;
    }

    const ambGeo = new THREE.BufferGeometry();
    ambGeo.setAttribute('position', new THREE.BufferAttribute(ambCoords, 3));
    ambGeo.setAttribute('color', new THREE.BufferAttribute(ambColors, 3));

    const ambMat = new THREE.PointsMaterial({
      size: 0.038,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ambientPoints = new THREE.Points(ambGeo, ambMat);
    ambientParticlesRef.current = ambientPoints;
    scene.add(ambientPoints);

    // Lateral Sagittal Angle matching uploaded reference:
    // Frontal lobe facing left, brainstem descending at bottom right
    const baseRotY = -Math.PI / 2; // -1.57 radians

    // -----------------------------------------------------------------
    // 6. ANIMATION & SYNAPTIC ACTION POTENTIAL LOOP
    // -----------------------------------------------------------------
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const anim = animStateRef.current;
      anim.time += 0.016;

      // Smooth pulse speed & hover bloom interpolation
      anim.pulseSpeed += (anim.targetPulseSpeed - anim.pulseSpeed) * 0.08;
      anim.hoverBloom += (anim.targetHoverBloom - anim.hoverBloom) * 0.08;

      // Smooth user drag rotation interpolation
      const drag = dragStateRef.current;
      drag.currentRotationX += (drag.targetRotationX - drag.currentRotationX) * 0.12;
      drag.currentRotationY += (drag.targetRotationY - drag.currentRotationY) * 0.12;

      // 3D Brain Motion: Base lateral orientation + User drag rotation only.
      // Zero rotation while hovering - rotates ONLY when dragged.
      if (brainGroupRef.current) {
        brainGroupRef.current.rotation.y = baseRotY + drag.currentRotationY;
        brainGroupRef.current.rotation.x = drag.currentRotationX;
        brainGroupRef.current.rotation.z = 0;
        brainGroupRef.current.position.y = 0;

        // Hover scale bounce
        const hoverScale = 1.0 + anim.hoverBloom * 0.04;
        brainGroupRef.current.scale.set(hoverScale, hoverScale, hoverScale);
      }

      // Ambient star dust drift
      if (ambientParticlesRef.current) {
        ambientParticlesRef.current.rotation.y = -anim.time * 0.025;
      }

      // Animated Electrical Action Potentials Traveling Down Fiber Tubes
      if (fiberPulsePointsRef.current && fiberPulseColorsRef.current) {
        const colorAttr = fiberPulsePointsRef.current.geometry.attributes.color as THREE.BufferAttribute;
        const origCols = fiberPulseColorsRef.current;
        const currentCols = colorAttr.array as Float32Array;
        const totalPulsePts = origCols.length / 3;

        const pulseCycle = (anim.time * 1.8 * anim.pulseSpeed) % 1.0;
        const bloom = anim.hoverBloom;

        for (let i = 0; i < totalPulsePts; i++) {
          const frac = (i / totalPulsePts);
          const dist = Math.abs(((frac + pulseCycle) % 1.0) - 0.5);
          const intensity = Math.max(0, 1.0 - dist * 3.5);

          const idx = i * 3;
          const boost = 1.0 + intensity * (2.8 + bloom * 1.8);
          currentCols[idx] = Math.min(1.0, origCols[idx] * boost);
          currentCols[idx + 1] = Math.min(1.0, origCols[idx + 1] * boost);
          currentCols[idx + 2] = Math.min(1.0, origCols[idx + 2] * boost);
        }
        colorAttr.needsUpdate = true;
      }

      // Mode Blending (Neural Tractography is Primary Showcase)
      const currentMode = anim.mode;

      if (neuralMasterGroupRef.current) {
        const targetOp = currentMode === 'neural' ? 1.0 : 0.05;
        neuralMasterGroupRef.current.visible = targetOp > 0.01;
      }

      if (particleMeshRef.current) {
        const pMat = particleMeshRef.current.material as THREE.MeshStandardMaterial;
        const targetOp = currentMode === 'particle' ? 0.95 : 0.0;
        pMat.opacity += (targetOp - pMat.opacity) * 0.1;
        particleMeshRef.current.visible = pMat.opacity > 0.01;
      }

      if (anatomicalMeshRef.current) {
        const aMat = anatomicalMeshRef.current.material as THREE.MeshStandardMaterial;
        const targetOp = currentMode === 'anatomical' ? 0.92 : 0.0;
        aMat.opacity += (targetOp - aMat.opacity) * 0.1;
        anatomicalMeshRef.current.visible = aMat.opacity > 0.01;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      glowTexture.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full h-full select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} ${className}`}
      style={{ touchAction: 'none' }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
