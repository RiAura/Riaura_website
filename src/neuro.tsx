import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { clampNeuroProgress as clamp, neuroChapterAt, neuroChapters as chapters, neuroLevels } from './neuro-content';
import { publicPath } from './paths';
import './neuro.web.css';

const chapterPositions = [0, .5, .84] as const;
const random = (n: number) => { const x = Math.sin(n * 127.1 + 71.7) * 43758.5453; return x - Math.floor(x); };
const points = Array.from({ length: 96 }, (_, i) => ({x:random(i*3),y:random(i*3+1),phase:random(i*3+2)*Math.PI*2}));
const edges = points.flatMap((a,i)=>points.slice(i+1).flatMap((b,k)=>{
  const distance=Math.hypot((a.x-b.x)*1.45,a.y-b.y);
  return distance<.19?[{a,b,distance,order:random(i*97+k+7)}]:[];
})).sort((a,b)=>a.order-b.order);

export function Neuroplasticity({ motion }: { motion: boolean }) {
  const wrapper = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  const [progress,setProgress]=useState(0);
  const [interaction,setInteraction]=useState(0);
  const target = useRef(0);
  const held = useRef<{ position: number; arriving: boolean } | null>(null);
  const displayed = useRef(0);
  const pulseStart = useRef<number | null>(null);
  const [inView, setInView] = useState(false);
  const anchors = useRef<(HTMLDivElement | null)[]>([]);
  const stageView = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = wrapper.current;
    const viewport = stageView.current;
    if (!section || !viewport) return;
    const reset = () => {
      held.current = null;
      displayed.current = 0;
      pulseStart.current = null;
      target.current = 0;
      viewport.style.setProperty('--neural-energy', '0');
      setStage(0);
      setProgress(0);
    };
    const update = () => {
      const bounds = section.getBoundingClientRect();
      if (bounds.top >= innerHeight || bounds.bottom <= 0) {
        reset();
        return;
      }
      if (!motion || innerHeight <= 570) return;
      const travel = Math.max(1, bounds.height - viewport.clientHeight);
      const value = clamp(-bounds.top / travel);
      const selection = held.current;
      if (selection) {
        if (Math.abs(value - selection.position) < .003) selection.arriving = false;
        else if (!selection.arriving) held.current = null;
        if (held.current) return;
      }
      target.current = value;
      setProgress(value);
      setStage(neuroChapterAt(value));
    };
    const release = () => { held.current = null; };
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      update();
    });
    observer.observe(viewport);
    document.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchmove', release, { passive: true });
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchmove', release);
    };
  }, [motion]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let frame = 0;
    let last = 0;
    function draw(time: number) {
      if (!el || !ctx) return;
      const w = el.clientWidth, h = el.clientHeight, ratio = Math.min(devicePixelRatio, 2);
      if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
        el.width = Math.round(w * ratio); el.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const elapsed = time ? (last ? Math.min(50, time - last) : 16) : 0;
      last = time;
      if (target.current <= .002) {
        displayed.current = 0;
        pulseStart.current = null;
      } else {
        displayed.current += (target.current - displayed.current) * (motion ? 1 - Math.exp(-elapsed / 240) : 1);
        if (time && pulseStart.current === null) pulseStart.current = time;
      }
      const current = displayed.current;
      const pulseTime = time && pulseStart.current !== null ? time - pulseStart.current : 0;
      const signal = motion ? clamp(pulseTime / 850) * (.94 + .06 * Math.sin(pulseTime / 390)) : 1;
      const energy = clamp(current * 1.12) * signal;
      el.parentElement?.style.setProperty('--neural-energy', energy.toFixed(3));
      const limit = Math.floor(edges.length * (.07 + current * .93));
      const nodePosition = (point:typeof points[number]) => ({
        x: point.x * w + Math.sin(pulseTime * .0004 + point.phase) * 3,
        y: point.y * h + Math.cos(pulseTime * .0004 + point.phase) * 3,
      });
      edges.forEach(({a,b,distance,order},i) => {
        const A=nodePosition(a), B=nodePosition(b);
        const active=i<limit?energy:0;
        const strength=.028+active*.72*(1-distance*3);
        ctx.strokeStyle='rgba(227,184,117,'+strength+')';ctx.lineWidth=.5+active*2.1*(1-distance*3);
        const cx=(A.x+B.x)/2+Math.sin(order*8)*20,cy=(A.y+B.y)/2+Math.cos(order*8)*20;
        ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.quadraticCurveTo(cx,cy,B.x,B.y);ctx.stroke();
        if (motion && active>.015 && i % 5 === 0) {
          const t=(pulseTime/(2100-current*1050)+order)%1,q=1-t;
          const x=q*q*A.x+2*q*t*cx+t*t*B.x,y=q*q*A.y+2*q*t*cy+t*t*B.y;
          const glow=ctx.createRadialGradient(x,y,0,x,y,9);glow.addColorStop(0,'rgba(255,243,200,'+Math.min(1,active*1.45)+')');glow.addColorStop(1,'rgba(238,186,90,0)');
          ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();
        }
      });
      points.forEach(point => {
        const {x,y}=nodePosition(point),r=2.2+current*3+Math.sin(pulseTime/650+point.phase)*.9;
        const glow=ctx.createRadialGradient(x,y,0,x,y,r*5);
        glow.addColorStop(0,'rgba(255,234,178,'+(.055+energy*.90)+')');glow.addColorStop(.23,'rgba(229,180,98,'+(.035+energy*.38)+')');glow.addColorStop(1,'rgba(229,180,98,0)');
        ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r*5,0,Math.PI*2);ctx.fill();
      });
    }
    const fit = new ResizeObserver(() => { if (!frame) draw(0); }); fit.observe(el);
    const tick = (t: number) => { draw(t); frame = requestAnimationFrame(tick); };
    if (motion && inView) frame = requestAnimationFrame(tick);
    else draw(0);
    return () => { cancelAnimationFrame(frame); fit.disconnect(); };
  }, [interaction, motion, inView]);

  return <section ref={wrapper} className={'neural-story'+(!motion?' neural-story-still':'')} aria-label="Neuroplasticity">
    <div ref={stageView} className="neural-stage" style={{ '--neuron-photo': `url("${publicPath('/anatomy/neuron-microscopy.jpg')}")` } as CSSProperties}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="neural-copy">
        <small>Neuroplasticity</small>
        <div className="neural-tabs">{chapters.map(([name], i) =>
          <button key={name} aria-pressed={stage === i} onClick={() => {
            const value = neuroLevels[i];
            const section = wrapper.current;
            const viewport = stageView.current;
            const canScroll = motion && innerHeight > 570 && section && viewport;
            const position = chapterPositions[i];
            held.current = canScroll ? { position, arriving: true } : null;
            if (canScroll) anchors.current[i]?.scrollIntoView({ block: 'start', behavior: 'smooth' });
            displayed.current = 0;
            pulseStart.current = null;
            target.current = value;
            setProgress(value);
            setStage(i);
            setInteraction(n => n + 1);
          }}>{name}</button>)}</div>
      </div>
      <div className="neural-narrative">
        <h3 key={stage} className={motion ? 'chapter-enter' : ''}>{chapters[stage][1]}</h3>
        <p>{chapters[stage][2]}</p>
        <small>Conceptual illustration</small>
      </div>
      <div className="neural-progress" aria-hidden="true"><i style={{transform:'scaleX('+progress+')'}}/></div>
    </div>
    {chapters.map(([name],i) => <div aria-hidden="true" key={name} className="chapter-marker" style={{ top: `calc((100% - 100vh) * ${chapterPositions[i]})` }} ref={el => {anchors.current[i]=el;}} />)}
  </section>;
}
