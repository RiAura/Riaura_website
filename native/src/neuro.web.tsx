import { useEffect, useRef, useState } from 'react';
import './neuro.web.css';

const chapters = [
  ['Form', 'The brain is designed to adapt.', 'Experiences and learning can change how networks of brain cells communicate.'],
  ['Strengthen', 'Practice can reinforce connections.', 'Repeated engagement can strengthen patterns of activity associated with a learned skill.'],
  ['Reorganise', 'Learning can reshape a network.', 'Connections can change as we learn, adapt and respond to new experiences.'],
];
const points = Array.from({ length: 84 }, (_, i) => {
  const radius = Math.sqrt((i + 0.5) / 84);
  return { x: 0.5 + Math.cos(i * 2.39996) * radius * 0.47, y: 0.5 + Math.sin(i * 2.39996) * radius * 0.43 };
});
const edges = points.flatMap((a, i) => points.slice(i + 1).flatMap((b, k) =>
  Math.hypot(a.x - b.x, a.y - b.y) < 0.16 ? [{ a, b, end: i + k + 1 }] : []));

export function Neuroplasticity({ motion, visible }: { motion: boolean; visible: boolean; row: boolean }) {
  const wrapper = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  const [inView, setInView] = useState(false);
  const anchors = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (wrapper.current) observer.observe(wrapper.current);
    const update = () => {
      const bounds = wrapper.current?.getBoundingClientRect();
      if (innerHeight > 570 && bounds && bounds.top < innerHeight && bounds.bottom > 0) {
        const progress = Math.max(0, -bounds.top / Math.max(1, bounds.height - innerHeight * 0.76));
        setStage(Math.min(2, Math.round(progress * 2)));
      }
    };
    document.addEventListener('scroll', update, true);
    update();
    return () => { observer.disconnect(); document.removeEventListener('scroll', update, true); };
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let frame = 0;
    const limit = [30, 57, 84][stage];
    function draw(time: number) {
      if (!el || !ctx) return;
      const w = el.clientWidth, h = el.clientHeight, ratio = Math.min(devicePixelRatio, 2);
      if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
        el.width = Math.round(w * ratio); el.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      edges.forEach(({ a, b, end }, i) => {
        if (end >= limit) return;
        ctx.strokeStyle = 'rgba(218,181,114,.42)'; ctx.beginPath();
        ctx.moveTo(a.x*w,a.y*h); ctx.lineTo(b.x*w,b.y*h); ctx.stroke();
        if (i % 5 === 0) {
          const t = (time / 1900 + i * 0.13) % 1;
          ctx.fillStyle = '#F9DDA3'; ctx.beginPath();
          ctx.arc((a.x+(b.x-a.x)*t)*w,(a.y+(b.y-a.y)*t)*h,2,0,Math.PI*2); ctx.fill();
        }
      });
      points.forEach(({x,y},i) => {
        ctx.fillStyle = i < limit ? '#DFBB80' : '#405453';
        ctx.beginPath(); ctx.arc(x*w,y*h,i < limit ? 2.6 : 1,0,Math.PI*2); ctx.fill();
      });
    }
    const fit = new ResizeObserver(() => draw(0)); fit.observe(el);
    const tick = (t: number) => { draw(t); frame = requestAnimationFrame(tick); };
    if (motion && visible && inView) frame = requestAnimationFrame(tick);
    else draw(0);
    return () => { cancelAnimationFrame(frame); fit.disconnect(); };
  }, [stage, motion, visible, inView]);

  return <section ref={wrapper} className="neural-story" aria-label="Neuroplasticity">
    <div className="neural-stage">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="neural-copy">
        <small>Neuroplasticity</small>
        <div className="neural-tabs">{chapters.map(([name], i) =>
          <button key={name} aria-pressed={stage === i} onClick={() => {
            setStage(i); anchors.current[i]?.scrollIntoView({block:'start', behavior:'instant'});
          }}>{name}</button>)}</div>
        <h3 key={stage} className={motion ? 'chapter-enter' : ''}>{chapters[stage][1]}</h3>
        <p>{chapters[stage][2]}</p>
        <small>Conceptual illustration</small>
      </div>
    </div>
    {chapters.map(([name],i) => <div aria-hidden="true" key={name} className={'chapter-marker marker-'+i} ref={el => {anchors.current[i]=el;}} />)}
  </section>;
}
