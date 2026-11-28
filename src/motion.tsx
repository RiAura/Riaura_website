import { useEffect, useRef, useState, type ReactNode } from 'react';
import { css, type Style } from './layout';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

export type MotionVariant = 'rise' | 'left' | 'right' | 'scale' | 'fade' | 'settle';
const movement: Record<MotionVariant, [string, number]> = {
  rise: ['translateY(30px)', 760],
  left: ['translateX(-34px) scale(.985)', 870],
  right: ['translateX(34px) scale(.985)', 870],
  scale: ['translateY(10px) scale(.94)', 820],
  fade: ['none', 650],
  settle: ['translateY(45px) scale(.975)', 980],
};

export function MotionPanel({ children, enabled, trigger, delay = 0, enter = false, style, variant = 'rise' }: {
  children: ReactNode; enabled: boolean; trigger?: number | string | boolean; delay?: number;
  enter?: boolean; style?: Style; variant?: MotionVariant;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const entered = useRef(false);
  const previousTrigger = useRef(trigger);
  useEffect(() => {
    const changed = previousTrigger.current !== trigger;
    previousTrigger.current = trigger;
    if (!enabled || (enter ? entered.current : !changed)) return;
    if (enter) entered.current = true;
    const [transform, duration] = movement[variant];
    const animation = panel.current?.animate(
      [{ opacity: enter ? 0 : .5, transform }, { opacity: 1, transform: 'none' }],
      { duration, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
    );
    return () => animation?.cancel();
  }, [delay, enabled, enter, trigger, variant]);
  return <div ref={panel} className="layout-box" style={css(style)}>{children}</div>;
}
