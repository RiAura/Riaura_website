import { useEffect, useRef } from "react";

interface NeuralPlexusProps {
  /** Line/dot colour. Defaults to a cool neural blue. */
  color?: string;
}

/**
 * A self-contained animated "neural web" backdrop — drifting points wired to
 * their near neighbours by fading lines, the plexus look shared across every
 * subpage. Drawn on a 2D canvas (no WebGL, no assets), so it can sit behind any
 * page's content without depending on the 3D scene bleeding through.
 *
 * Sits at the very back of its container (z-index 0); page content should sit
 * above it. Pauses when the tab is hidden and respects reduced-motion.
 */
export default function NeuralPlexus({ color = "#94A3B8" }: NeuralPlexusProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0;

    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(W * DPR));
      canvas.height = Math.max(1, Math.round(H * DPR));
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Point count scales with area but is capped — the link pass is O(n²), so
    // this keeps it cheap on large screens. Dense enough to read as a real web.
    const COUNT = Math.max(70, Math.min(170, Math.round((W * H) / 8500)));
    const SPEED = reduced ? 0 : 0.22;
    const pts = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * SPEED,
      vy: (Math.random() - 0.5) * SPEED,
    }));

    const LINK = 165;      // px within which two points are wired
    const paused = { v: false };
    const onVis = () => { paused.v = document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }

      ctx.strokeStyle = color;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx.globalAlpha = (1 - d / LINK) * 0.34;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 0.75;
      ctx.fillStyle = color;
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (paused.v) return;
      draw();
    };

    if (reduced) {
      draw(); // one static frame
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [color]);

  return <canvas ref={ref} className="sec-plexus" aria-hidden="true" />;
}
