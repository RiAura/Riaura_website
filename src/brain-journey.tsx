import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { createBrainMaterial } from './brain-material.web';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { publicPath } from './paths';
import './brain-journey.css';

const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const smooth=(n:number,a:number,b:number)=>{const t=clamp((n-a)/(b-a));return t*t*(3-2*t)};
// The scroll camera uses the continuous path from the original RiAura experience.
const frames=[
  {t:0,z:5.6,y:.05},{t:.2,z:3.5,y:0},{t:.38,z:1.8,y:-.05},
  {t:.52,z:.3,y:-.05},{t:.65,z:-.8,y:-.05},{t:1,z:-3.5,y:.05},
];
function tangent(i:number,axis:'z'|'y'){
  const a=frames[Math.max(0,i-1)],b=frames[Math.min(frames.length-1,i+1)];
  return (b[axis]-a[axis])/(b.t-a.t);
}
function cameraPath(t:number,target:THREE.Vector3){
  const i=Math.min(frames.length-2,Math.max(0,frames.findIndex(f=>f.t>=t)-1));
  const a=frames[i],b=frames[i+1],h=b.t-a.t,u=clamp((t-a.t)/h),u2=u*u,u3=u2*u;
  const axis=(k:'z'|'y')=>(2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*h*tangent(i,k)+(-2*u3+3*u2)*b[k]+(u3-u2)*h*tangent(i+1,k);
  target.set(0,axis('y'),axis('z'));
}

export function BrainJourney({motion,children}:{motion:boolean;children?:ReactNode}){
  const section=useRef<HTMLElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const head=useRef<HTMLImageElement>(null);
  const overlay=useRef<HTMLDivElement>(null);
  const target=useRef(0);
  const wake=useRef(()=>{});
  const motionRef=useRef(motion);
  const [ready,setReady]=useState(false);
  const [interactive,setInteractive]=useState(!motion);
  useEffect(()=>{motionRef.current=motion;wake.current()},[motion]);
  useEffect(()=>{
    const el=canvas.current,wrapper=section.current,viewport=stage.current;
    if(!el||!wrapper||!viewport)return;
    let renderer:THREE.WebGLRenderer;
    try{renderer=new THREE.WebGLRenderer({canvas:el,alpha:true,antialias:true})}
    catch {
      const fallback = requestAnimationFrame(() => setInteractive(true));
      return () => cancelAnimationFrame(fallback);
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(45,1,.01,100);camera.position.set(0,.05,5.6);
    const position=new THREE.Vector3(),look=new THREE.Vector3(0,.05,0),direction=new THREE.Vector3(0,0,-1);
    camera.lookAt(look);
    scene.add(new THREE.HemisphereLight(0xc4e8ed,0x253040,1.7));
    for(const [x,y,z,power,color] of [[3,3,4,3.8,0xcceef9],[-4,1,1,2,0x9a8aba],[0,-2,-3,3,0x7dd5ca]]){
      const light=new THREE.DirectionalLight(color,power);light.position.set(x,y,z);scene.add(light);
    }
    const group=new THREE.Group();group.rotation.y=Math.PI*.38;scene.add(group);
    const surface=createBrainMaterial();
    surface.transparent=true;
    const wire=new THREE.MeshBasicMaterial({color:0x91c9e8,wireframe:true,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide});
    const particleGeometry=new THREE.BufferGeometry(),particlePositions=new Float32Array(1800);
    for(let i=0;i<particlePositions.length;i+=3){particlePositions[i]=Math.sin(i*13.71)*4;particlePositions[i+1]=Math.sin(i*8.45)*2.7;particlePositions[i+2]=Math.sin(i*4.32)*5}
    particleGeometry.setAttribute('position',new THREE.BufferAttribute(particlePositions,3));
    const particleMaterial=new THREE.PointsMaterial({color:0x9bb9d5,size:.018,transparent:true,opacity:.15,depthWrite:false});
    const particles=new THREE.Points(particleGeometry,particleMaterial);scene.add(particles);
    let solid:THREE.Group|undefined,network:THREE.Group|undefined;
    let disposed=false,visible=false,frame=0,last=0,current=0,overlayActive=false;
    const render=(time:number)=>{
      frame=0;if(disposed||!visible||!solid||!network)return;
      const dt=last?Math.min(.075,(time-last)/1000):.016;last=time;
      const active=motionRef.current;
      current+=(target.current-current)*(active?1-Math.exp(-3*dt):1);
      if(Math.abs(current-target.current)<.0003)current=target.current;
      const cameraProgress=active?clamp(current/.74):1;
      cameraPath(cameraProgress,position);
      const fit=Math.max(1,.74/camera.aspect);
      position.z*=1+(fit-1)*smooth(cameraProgress,.82,1);
      camera.position.lerp(position,active?1-Math.exp(-5.5*dt):1);
      if(camera.position.distanceTo(position)<.002)camera.position.copy(position);
      const nextLook=look.clone().sub(camera.position).normalize();
      const angle=smooth(cameraProgress,.48,.73)*Math.PI;
      direction.set(Math.sin(angle),0,-Math.cos(angle));
      nextLook.lerp(direction,1-smooth(Math.abs(camera.position.z),.1,1.15)).normalize();
      camera.lookAt(camera.position.clone().add(nextLook));
      const into=1-smooth(cameraProgress,.35,.55),out=smooth(cameraProgress,.64,.83);
      surface.opacity=Math.max(into,out);surface.depthWrite=surface.opacity>.97;solid.visible=surface.opacity>.01;
      wire.opacity=Math.sin(clamp((cameraProgress-.29)/.42)*Math.PI)*.18;network.visible=wire.opacity>.001;
      group.rotation.y+=active?dt*(.12+out*.05):0;
      group.scale.setScalar(1+(active?out*.018*Math.sin(time*.0011):0));
      particleMaterial.opacity=.12+Math.sin(cameraProgress*Math.PI)*.22;
      particles.rotation.y+=active?dt*.025:0;
      if(head.current){
        const fade=active?1-smooth(current,0,.12):0;
        head.current.style.opacity=String(fade);
        head.current.style.transform='scale('+(1+smooth(current,0,.12)*.6)+')';
      }
      const reveal=active?smooth(current,.71,.82):1;
      if(overlay.current){overlay.current.style.opacity=String(reveal);overlay.current.style.transform='translateY('+((1-reveal)*16)+'px)'}
      const enabled=reveal>.96;
      if(enabled!==overlayActive){overlayActive=enabled;setInteractive(enabled)}
      renderer.render(scene,camera);
      if(active)frame=requestAnimationFrame(render);
    };
    const request=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(render)};wake.current=request;
    const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);request()};
    const size=new ResizeObserver(resize);size.observe(el);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;request()});observer.observe(viewport);
    const scroll=()=>{
      if(!motionRef.current)return;
      const rect=wrapper.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)return;
      target.current=clamp(-rect.top/Math.max(1,rect.height-viewport.clientHeight));request();
    };
    document.addEventListener('scroll',scroll,true);
    new GLTFLoader().load(publicPath('/anatomy/journey-brain.glb'),gltf=>{
      if(disposed){gltf.scene.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose()});return}
      solid=gltf.scene;const bounds=new THREE.Box3().setFromObject(solid),scale=1.65/Math.max(bounds.getSize(new THREE.Vector3()).y,.01);
      solid.position.copy(bounds.getCenter(new THREE.Vector3()).multiplyScalar(-scale));solid.scale.setScalar(scale);
      solid.traverse(o=>{if(o instanceof THREE.Mesh)o.material=surface});
      network=solid.clone(true);network.traverse(o=>{if(o instanceof THREE.Mesh)o.material=wire});network.visible=false;
      group.add(solid,network);setReady(true);resize();scroll();request();
    },undefined,()=>{setInteractive(true)});
    return()=>{disposed=true;cancelAnimationFrame(frame);size.disconnect();observer.disconnect();document.removeEventListener('scroll',scroll,true);solid?.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose()});surface.dispose();wire.dispose();particleGeometry.dispose();particleMaterial.dispose();renderer.dispose();wake.current=()=>{}};
  },[]);
  return <section ref={section} className={'brain-journey'+(!motion?' brain-journey-still':'')} aria-label="Journey through the brain">
    <div ref={stage} className="brain-journey-stage">
      <div className="brain-journey-visual" aria-hidden="true">
        <canvas ref={canvas} data-testid="brain-journey-canvas" data-ready={ready}/>
        <img ref={head} className="brain-journey-head" src={publicPath('/anatomy/head-journey.jpg')} alt="" style={{opacity:motion?1:0}}/>
      </div>
      <div ref={overlay} className="brain-journey-products" data-interactive={interactive} aria-hidden={!interactive} inert={!interactive}>{children}</div>
    </div>
  </section>
}
