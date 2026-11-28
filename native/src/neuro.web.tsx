import { useEffect, useRef, useState } from 'react';
import './neuro.web.css';

const chapters = [
  ['Form', 'The brain is designed to adapt.', 'Experiences and learning can change how networks of brain cells communicate.'],
  ['Strengthen', 'Practice can reinforce connections.', 'Repeated engagement can strengthen patterns of activity associated with a learned skill.'],
  ['Reorganise', 'Learning can reshape a network.', 'Connections can change as we learn, adapt and respond to new experiences.'],
];
const random = (n: number) => { const x = Math.sin(n * 127.1 + 71.7) * 43758.5453; return x - Math.floor(x); };
const points = Array.from({ length: 96 }, (_, i) => ({x:random(i*3),y:random(i*3+1),phase:random(i*3+2)*Math.PI*2}));
const edges = points.flatMap((a,i)=>points.slice(i+1).flatMap((b,k)=>{
  const distance=Math.hypot((a.x-b.x)*1.45,a.y-b.y);
  return distance<.19?[{a,b,distance,order:random(i*97+k+7)}]:[];
})).sort((a,b)=>a.order-b.order);

export function Neuroplasticity({ motion, visible }: { motion: boolean; visible: boolean; row: boolean }) {
  const wrapper = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  const [progress,setProgress]=useState(0);
  const [interaction,setInteraction]=useState(0);
  const target=useRef(0);
  const manual=useRef(0);
  const displayed=useRef(0);
  const [inView, setInView] = useState(false);
  const anchors = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (wrapper.current) observer.observe(wrapper.current);
    const update = () => {
      const bounds = wrapper.current?.getBoundingClientRect();
      if (motion && innerHeight > 570 && bounds && bounds.top < innerHeight && bounds.bottom > 0) {
        const value=Math.max(0,Math.min(1,-bounds.top/Math.max(1,(bounds.height-innerHeight)*.92)));
        target.current=Math.max(value,manual.current);setProgress(value);
        setStage(value<.33?0:value<.66?1:2);
      } else if(bounds && (bounds.top>=innerHeight || bounds.bottom<=0)){
        manual.current=0;
      }
    };
    document.addEventListener('scroll', update, true);
    update();
    return () => { observer.disconnect(); document.removeEventListener('scroll', update, true); };
  }, [motion]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let frame = 0;
    let current=displayed.current;
    function draw(time: number) {
      if (!el || !ctx) return;
      const w = el.clientWidth, h = el.clientHeight, ratio = Math.min(devicePixelRatio, 2);
      if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
        el.width = Math.round(w * ratio); el.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      current+=(target.current-current)*(motion ? .035 : 1);
      displayed.current=current;
      const energy=Math.min(1,Math.max(0,(current-.015)/.82));
      el.parentElement?.style.setProperty('--neural-energy',energy.toFixed(3));
      const limit=Math.floor(edges.length*(.055+current*.945));
      const nodePosition=(point:typeof points[number])=>({x:point.x*w+Math.sin(time*.0004+point.phase)*3,y:point.y*h+Math.cos(time*.0004+point.phase)*3});
      edges.forEach(({a,b,distance,order},i) => {
        const A=nodePosition(a), B=nodePosition(b);
        const active=i<limit?energy:0;
        const strength=.045+active*.72*(1-distance*3);
        ctx.strokeStyle='rgba(227,184,117,'+strength+')';ctx.lineWidth=.5+active*2.1*(1-distance*3);
        const cx=(A.x+B.x)/2+Math.sin(order*8)*20,cy=(A.y+B.y)/2+Math.cos(order*8)*20;
        ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.quadraticCurveTo(cx,cy,B.x,B.y);ctx.stroke();
        if (active>.025 && i % 5 === 0) {
          const t=(time/(2100-current*1050)+order)%1,q=1-t;
          const x=q*q*A.x+2*q*t*cx+t*t*B.x,y=q*q*A.y+2*q*t*cy+t*t*B.y;
          const glow=ctx.createRadialGradient(x,y,0,x,y,9);glow.addColorStop(0,'rgba(255,243,200,'+Math.min(1,active*1.45)+')');glow.addColorStop(1,'rgba(238,186,90,0)');
          ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();
        }
      });
      points.forEach(point => {
        const {x,y}=nodePosition(point),r=2.2+current*3+Math.sin(time/650+point.phase)*.9;
        const glow=ctx.createRadialGradient(x,y,0,x,y,r*5);
        glow.addColorStop(0,'rgba(255,234,178,'+(.10+energy*.86)+')');glow.addColorStop(.23,'rgba(229,180,98,'+(.035+energy*.38)+')');glow.addColorStop(1,'rgba(229,180,98,0)');
        ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r*5,0,Math.PI*2);ctx.fill();
      });
    }
    const fit = new ResizeObserver(() => draw(0)); fit.observe(el);
    const tick = (t: number) => { draw(t); frame = requestAnimationFrame(tick); };
    if (motion && visible && inView) frame = requestAnimationFrame(tick);
    else draw(0);
    return () => { cancelAnimationFrame(frame); fit.disconnect(); };
  }, [stage, interaction, motion, visible, inView]);

  return <section ref={wrapper} className={'neural-story'+(!motion?' neural-story-still':'')} aria-label="Neuroplasticity">
    <div className="neural-stage">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="neural-copy">
        <small>Neuroplasticity</small>
        <div className="neural-tabs">{chapters.map(([name], i) =>
          <button key={name} aria-pressed={stage === i} onClick={() => {
            const value=[.19,.5,.9][i];manual.current=i===0?.19:0;target.current=value;setProgress(value);setStage(i);setInteraction(n=>n+1);
            if(motion)anchors.current[i]?.scrollIntoView({block:'start', behavior:'smooth'});
          }}>{name}</button>)}</div>
      </div>
      <div className="neural-narrative">
        <h3 key={stage} className={motion ? 'chapter-enter' : ''}>{chapters[stage][1]}</h3>
        <p>{chapters[stage][2]}</p>
        <small>Conceptual illustration</small>
      </div>
      <div className="neural-progress" aria-hidden="true"><i style={{transform:'scaleX('+progress+')'}}/></div>
    </div>
    {chapters.map(([name],i) => <div aria-hidden="true" key={name} className={'chapter-marker marker-'+i} ref={el => {anchors.current[i]=el;}} />)}
  </section>;
}
