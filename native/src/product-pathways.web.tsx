import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { products } from './content';
import { ProductVisual } from './product-visual';
import { productHighlights } from './product-pathways-content';
import './product-pathways.css';

const nodes=[
  {color:'#60dcd5',path:'M500 280 C390 225 210 175 25 175',symbol:'◎'},
  {color:'#e9b65d',path:'M500 310 C370 365 210 425 25 425',symbol:'✳'},
  {color:'#ae93fb',path:'M500 280 C610 225 700 175 810 175',symbol:'◉'},
  {color:'#7ddaa7',path:'M500 310 C630 365 700 425 810 425',symbol:'↗'},
];
const mobilePaths=['M500 280 C360 170 200 60 65 25','M500 310 C360 430 200 540 65 575','M500 280 C650 170 730 65 585 25','M500 310 C650 430 730 540 585 575'];

function PathwayBrain({motion}:{motion:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const motionRef=useRef(motion);
  const wake=useRef(()=>{});
  const [ready,setReady]=useState(false);
  useEffect(()=>{motionRef.current=motion;wake.current()},[motion]);
  useEffect(()=>{
    const el=canvas.current;if(!el)return;
    let renderer:THREE.WebGLRenderer;
    try{renderer=new THREE.WebGLRenderer({canvas:el,alpha:true,antialias:true})}catch{return}
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(36,1,.1,50);camera.position.set(0,.1,4.6);camera.lookAt(0,0,0);
    scene.add(new THREE.HemisphereLight(0xa4d5f8,0x14243b,2.1));
    for(const [x,y,z,power,color] of [[3,3,4,4,0x7cc8ff],[-4,1,1,3,0x4969ee],[0,-2,-3,2,0x60dcd5]]){
      const light=new THREE.DirectionalLight(color,power);light.position.set(x,y,z);scene.add(light);
    }
    const material=new THREE.MeshPhysicalMaterial({color:0x245c86,metalness:.42,roughness:.26,clearcoat:.65,clearcoatRoughness:.18,emissive:0x173853,emissiveIntensity:.3});
    const group=new THREE.Group();group.rotation.y=Math.PI*.38;scene.add(group);
    let model:THREE.Group|undefined,disposed=false,visible=false,frame=0,last=0;
    const render=(time:number)=>{
      frame=0;if(disposed||!visible||!model)return;
      const dt=last?Math.min(.05,(time-last)/1000):.016;last=time;
      if(motionRef.current)group.rotation.y+=dt*.18;
      renderer.render(scene,camera);
      if(motionRef.current)frame=requestAnimationFrame(render);
    };
    const request=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(render)};wake.current=request;
    const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.position.z=4.6*Math.max(1,.87/camera.aspect);camera.updateProjectionMatrix();renderer.setSize(w,h,false);request()};
    const size=new ResizeObserver(resize);size.observe(el);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;request()});observer.observe(el);
    new GLTFLoader().load('/anatomy/journey-brain.glb',gltf=>{
      if(disposed){gltf.scene.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose()});return}
      model=gltf.scene;const bounds=new THREE.Box3().setFromObject(model),scale=1.8/Math.max(bounds.getSize(new THREE.Vector3()).y,.01);
      model.position.copy(bounds.getCenter(new THREE.Vector3()).multiplyScalar(-scale));model.scale.setScalar(scale);
      model.traverse(o=>{if(o instanceof THREE.Mesh)o.material=material});group.add(model);setReady(true);resize();request();
    },undefined,()=>{});
    return()=>{disposed=true;cancelAnimationFrame(frame);size.disconnect();observer.disconnect();model?.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose()});material.dispose();renderer.dispose();wake.current=()=>{}};
  },[]);
  return <div className="pathway-brain" aria-hidden="true">{!ready&&<img src="/anatomy/head-journey.jpg" alt=""/>}<canvas ref={canvas} data-testid="pathway-brain-canvas" data-ready={ready}/></div>
}

export function ProductPathways({motion,selected,onSelect,onBack,embedded=false}:{motion:boolean;selected:number|null;onSelect:(index:number|null)=>void;onBack:()=>void;embedded?:boolean}){
  const section=useRef<HTMLElement>(null);
  const [entered,setEntered]=useState(false);
  useEffect(()=>{
    if(selected===null)return;
    const dismiss=(event:PointerEvent)=>{
      const active=section.current?.querySelector('.pathway-node-'+selected);
      if(!active?.contains(event.target as Node))onSelect(null);
    };
    document.addEventListener('pointerdown',dismiss,true);
    return()=>document.removeEventListener('pointerdown',dismiss,true);
  },[selected,onSelect]);
  useEffect(()=>{
    const element=section.current;if(!element)return;
    const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setEntered(true);observer.disconnect()}},{threshold:.25});
    observer.observe(element);return()=>observer.disconnect();
  },[]);
  return <section ref={section} id={embedded?'products':undefined} className={'product-pathways'+(embedded?' pathways-embedded':'')+(!motion?' pathways-still':'')+(entered?' pathways-entered':'')} aria-label="RiAura product pathways">
    <header className="pathways-header"><button className="pathways-back" onClick={onBack}>← Back through the brain</button><span>The RiAura ecosystem</span><h2>Four products. One journey.</h2></header>
    <div className="pathways-map">
      <svg className="pathways-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        {[160,245,330].map(r=><circle key={r} cx="500" cy="300" r={r} fill="none" stroke="#80c5e6" strokeOpacity=".12"/>)}
        {nodes.map((node,i)=><g key={i}><path d={node.path} fill="none" stroke={node.color} strokeWidth={selected===i?2.1:1} strokeOpacity={selected===i?.95:.48}/>
          {motion&&<circle r="4" fill={node.color}><animateMotion path={node.path} dur={(3.4+i*.4)+'s'} repeatCount="indefinite"/></circle>}
        </g>)}
      </svg>
      <svg className="pathways-lines pathways-lines-mobile" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        {[160,245,330].map(r=><circle key={r} cx="500" cy="300" r={r} fill="none" stroke="#80c5e6" strokeOpacity=".12"/>)}
        {nodes.map((node,i)=><g key={i}><path d={mobilePaths[i]} fill="none" stroke={node.color} strokeWidth={selected===i?3:1.7} strokeOpacity={selected===i?.95:.5}/>{motion&&<circle r="5" fill={node.color}><animateMotion path={mobilePaths[i]} dur={(3.4+i*.4)+'s'} repeatCount="indefinite"/></circle>}</g>)}
      </svg>
      {!embedded&&<PathwayBrain motion={motion}/>}
      {products.map((product,i)=>{
        const open=selected===i;
        return <div className={'pathway-node pathway-node-'+i+(open?' pathway-open':'')} key={product.name}
          style={{'--node-color':nodes[i].color} as React.CSSProperties}
          onPointerEnter={e=>{if(e.pointerType==='mouse')onSelect(i)}}
          onPointerLeave={e=>{if(e.pointerType==='mouse'&&open)onSelect(null)}}
          onKeyDown={e=>{if(e.key==='Escape'&&open){e.currentTarget.querySelector('button')?.focus();onSelect(null)}}}
          onBlur={e=>{if(open&&!e.currentTarget.contains(e.relatedTarget))onSelect(null)}}>
          <button className="pathway-trigger" aria-label={'Explore '+product.name} aria-expanded={open} aria-controls={open?'pathway-preview-'+i:undefined} onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))onSelect(i)}} onClick={()=>onSelect(i)}>
            <span className="pathway-icon" aria-hidden="true">{nodes[i].symbol}</span><span><strong>{product.name}</strong><small>{product.verb}.</small></span>
          </button>
          {open&&<div id={'pathway-preview-'+i} className="pathway-preview" data-testid={'product-preview-'+i}>
            <div className="pathway-photo"><ProductVisual index={i} animate={motion}/></div>
            <div className="pathway-preview-copy"><button className="pathway-close" aria-label={'Close '+product.name} onClick={()=>onSelect(null)}>×</button>
              <span>{product.status}</span><h3>{product.name}</h3><p>{product.description}</p><ul>{productHighlights[i].map(item=><li key={item}>{item}</li>)}</ul>
              <small>Illustrative concept</small>
            </div>
          </div>}
        </div>
      })}
    </div>
    <p className="pathways-instruction">Explore a pathway · Scroll to continue</p>
  </section>
}
