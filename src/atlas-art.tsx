import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { regions } from './atlas-model';
import { publicPath } from './paths';

const maps = ['cerebral_left', 'cerebral_right', 'external', 'brainstem', 'brainstem', 'brainstem','limbic','limbic','limbic'];
const views = [0.35, 0.05, -0.08, -0.85, -0.55, -0.35];
const focus = [[11,5],[12,-3],[7,0],[9,-6],[3,-5],[2,0]];

export default function AtlasArt({ index, animate, zoom, inside }: { index: number; animate: boolean; zoom: boolean; inside: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ index, animate, zoom, inside });
  const offset = useRef(0);
  const drag = useRef<number | null>(null);
  const repaint = useRef(() => {});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if(settings.current.index !== index) offset.current = 0;
    settings.current = { index, animate, zoom, inside };
    repaint.current();
  }, [index, animate, zoom, inside]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: element, alpha: true, antialias: true }); }
    catch { return; }
    let disposed = false, frame = 0, visible = false, last = 0, phase = 0;
    const controller = new AbortController();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const camera = new THREE.OrthographicCamera(-16, 16, 13, -13, 0.1, 120);
    const center = new THREE.Vector3(0,7,0);
    const scene = new THREE.Scene();
    const model = new THREE.Group();
    scene.add(model, new THREE.HemisphereLight(0xfaf3ea, 0x93bac4, 1.55));
    for (const [x,y,z,power,color] of [[16,28,20,2.65,0xfff0df],[-14,16,-14,2.05,0xc6ebef],[8,-9,16,.5,0xffd3be]]) {
      const light = new THREE.DirectionalLight(color, power);
      light.position.set(x,y,z); scene.add(light);
    }
    const meshes: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[] = [];
    const textures = new Map<string, THREE.Texture>();
    const mix = { value: 0 };
    const palette = regions.map(r => new THREE.Color(r.color));
    const draw = (time: number) => {
      frame = 0;
      if (disposed || !visible || !meshes.length) return;
      const dt = Math.min((time-last)/1000, 0.05); last = time;
      const { index: selected, animate: moving, zoom: closer, inside: interior } = settings.current;
      const ease = moving ? 1 - Math.exp(-7 * dt) : 1;
      if (moving && drag.current === null) phase += dt;
      const yaw = (interior ? -0.12 : views[selected]) + offset.current + (moving ? Math.sin(phase * 0.52) * 0.105 : 0);
      model.rotation.y += (yaw - model.rotation.y) * ease;
      camera.position.set(38, camera.position.y + ((selected === 5 ? 5 : 12) - camera.position.y) * ease, 0);
      const [focusY,focusZ]=focus[selected];
      center.lerp(new THREE.Vector3(0,interior?7:closer?focusY:7,interior?0:closer?focusZ:0),ease);
      camera.lookAt(center);
      camera.zoom += ((interior ? 1.65 : closer ? 1.85 : 1) - camera.zoom) * ease;
      camera.updateProjectionMatrix();
      mix.value += ((interior ? 0.13 : selected === 5 ? 0.44 : 1) - mix.value) * ease;
      meshes.forEach((mesh, i) => {
        const opacity = i >= 6 ? (interior ? 1 : 0) : i < 3 ? mix.value : 1;
        mesh.material.opacity += (opacity - mesh.material.opacity) * ease;
        mesh.visible = mesh.material.opacity > 0.01;
        mesh.material.userData.weights.value.forEach((_: number, k: number, a: number[]) => {
          a[k] += ((k === selected ? 1 : 0) - a[k]) * ease;
        });
      });
      renderer.render(scene,camera);
      if (moving) frame = requestAnimationFrame(draw);
    };
    const wake = () => { if (!frame && !disposed) frame = requestAnimationFrame(draw); };
    repaint.current = wake;
    const fit = () => {
      const w = element.clientWidth, h = element.clientHeight;
      if (!w || !h) return;
      const top = Math.max(12.2, 12.5*h/w);
      Object.assign(camera,{ top, bottom:-top, right:top*w/h, left:-top*w/h });
      camera.updateProjectionMatrix(); renderer.setSize(w,h,false); wake();
    };
    const size = new ResizeObserver(fit); size.observe(element);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    visibility.observe(element);
    const loader = new THREE.TextureLoader();
    async function load() {
      const response = await fetch(publicPath('/anatomy/surfaces.bin'),{signal:controller.signal});
      if (!response.ok) throw Error('Missing atlas geometry');
      const buffer = await response.arrayBuffer();
      if (disposed) return;
      let cursor = 0;
      for (const [part, name] of maps.entries()) {
        const n = new DataView(buffer,cursor,4).getUint32(0,true); cursor += 4;
        const geometry = new THREE.BufferGeometry();
        for (const [key, stride] of [['position',3],['normal',3],['uv',2]] as const) {
          geometry.setAttribute(key,new THREE.BufferAttribute(new Float32Array(buffer,cursor,n*stride),stride));
          cursor += n*stride*4;
        }
        const mask = part < 2 ? loader.load(publicPath('/anatomy/'+(part === 0 ? 'left' : 'right')+'-regions.png'),wake) : null;
        if (mask) textures.set(name+'-regions', mask);
        if (!textures.has(name)) {
          const texture = loader.load(publicPath('/anatomy/'+name+'.webp'),wake);
          texture.colorSpace = THREE.SRGBColorSpace;
          textures.set(name,texture);
        }
        const mat = new THREE.MeshStandardMaterial({map:textures.get(name),roughness:0.54,metalness:0.035,transparent:part<3 || part>=6, opacity:part>=6?0:1, side:THREE.FrontSide});
        const weights = {value:regions.map((_,k) => Number(k===settings.current.index))};
        mat.userData.weights = weights;
        mat.customProgramCacheKey = () => mask ? 'cortex' : 'region-'+part;
        mat.onBeforeCompile = shader => {
          shader.uniforms.weights = weights;
          shader.uniforms.accents = {value:palette};
          if (mask) shader.uniforms.regionMask = {value:mask};
          const tint = mask ? `vec4 m=texture2D(regionMask,vMapUv);
            vec4 w=m*vec4(weights[0],weights[1],weights[2],weights[3]);
            vec3 atlasTint=mix(base,accents[0],w.r); atlasTint=mix(atlasTint,accents[1],w.g);
            atlasTint=mix(atlasTint,accents[2],w.b); atlasTint=mix(atlasTint,accents[3],w.a);`
            : part>=6 ? `vec3 atlasTint=accents[${part===6?0:part===7?1:2}];`
            : `vec3 atlasTint=mix(base,accents[${part===2?4:5}],weights[${part===2?4:5}]);`;
          shader.fragmentShader = 'uniform float weights[6]; uniform vec3 accents[6]; uniform sampler2D regionMask;\n'+shader.fragmentShader.replace('#include <map_fragment>',
            '#include <map_fragment>\n vec3 base=vec3(.55,.47,.43); '+tint+
            '\n float tone=dot(diffuseColor.rgb,vec3(.299,.587,.114)); diffuseColor.rgb=atlasTint*(.42+tone*.92);');
        };
        const mesh = new THREE.Mesh(geometry,mat);
        if(part>=6) mesh.visible=false;
        meshes.push(mesh); model.add(mesh);
      }
      mix.value = 1; model.rotation.y = views[settings.current.index]; camera.position.set(38,12,0);
      fit(); setReady(true);
    }
    load().catch(() => { if (!disposed) setReady(false); });
    return () => {
      disposed=true; controller.abort(); cancelAnimationFrame(frame); size.disconnect(); visibility.disconnect();
      meshes.forEach(mesh => { mesh.geometry.dispose(); mesh.material.dispose(); });
      textures.forEach(t=>t.dispose()); renderer.dispose(); repaint.current=()=>{};
    };
  }, []);

  return <div style={{position:'absolute',inset:0, background:'radial-gradient(ellipse at 48% 44%,#38525d 0%,#273e49 46%,#162532 86%)'}}>
    {!ready && <img alt="" src={publicPath('/anatomy/view-'+(inside?'inside':index)+'.png')} style={{width:'100%',height:'100%',objectFit:'contain',filter:'brightness(1.15) saturate(1.22)',transform:zoom&&!inside?'scale(1.65)':'none',transition:animate?'transform .65s ease':'none'}}/>}
    <canvas ref={canvas} data-testid="atlas-canvas" data-ready={ready} aria-hidden="true"
      style={{display:'block',position:'absolute',inset:0,width:'100%',height:'100%',cursor:ready?'grab':'default',touchAction:'pan-y'}}
      onPointerDown={e=>{drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);}}
      onPointerMove={e=>{if(drag.current!==null){offset.current+=(e.clientX-drag.current)*0.009;drag.current=e.clientX;repaint.current();}}}
      onLostPointerCapture={()=>{drag.current=null;}}/>
  </div>;
}
