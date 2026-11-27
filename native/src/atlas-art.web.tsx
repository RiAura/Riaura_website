import { useEffect, useRef } from 'react';
import { brainPoints, project, regions } from './atlas-model';

export default function AtlasArt({ index, animate }: { index: number; animate: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const angle = useRef(regions[index].angle as number);
  const drag = useRef<number | null>(null);
  const offset = useRef(0);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;
    let frame = 0;
    let width = 0;
    let height = 0;
    const region = regions[index];
    const draw = (time: number) => {
      if (!width || !height) return;
      if (animate) angle.current += (region.angle + offset.current - angle.current) * 0.072;
      else angle.current = region.angle + offset.current;
      const viewAngle = angle.current + (animate && drag.current === null ? Math.sin(time / 2100) * 0.19 : 0);
      const scale = Math.min(width / 355, height / 258);
      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(width / 2, height / 2);
      context.scale(scale, scale);
      context.strokeStyle = '#A9986A66';
      context.setLineDash([2, 5]);
      context.beginPath();
      context.ellipse(0, 0, 151, 108, 0, 0, Math.PI * 2);
      context.moveTo(-167, 0);
      context.lineTo(167, 0);
      context.stroke();
      context.setLineDash([]);
      for (const point of brainPoints) {
        const { x, y, perspective } = project(point, viewAngle);
        const active = point.region === index;
        context.globalAlpha = active ? Math.min(0.96, perspective * 0.85) : 0.48;
        context.fillStyle = active ? region.color : '#729487';
        context.beginPath();
        context.arc(x, y, (active ? 1.82 : 0.97) * perspective, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    };
    const fit = () => {
      width = element.clientWidth;
      height = element.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    };
    const tick = (time: number) => { draw(time); frame = requestAnimationFrame(tick); };
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    redraw.current = () => draw(performance.now());
    fit();
    if (animate) frame = requestAnimationFrame(tick);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [animate, index]);

  return <canvas ref={canvas} data-testid="atlas-canvas" aria-hidden="true"
    style={{ display: 'block', width: '100%', height: '100%', position: 'absolute', inset: 0, cursor: 'grab', touchAction: 'pan-y' }}
    onPointerDown={event => { drag.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId); }}
    onPointerMove={event => {
      if (drag.current === null) return;
      offset.current += (event.clientX - drag.current) * 0.012;
      drag.current = event.clientX;
      if (!animate) redraw.current();
    }}
    onLostPointerCapture={() => { drag.current = null; }} />;
}
