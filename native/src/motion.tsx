import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, RadialGradient, Stop } from 'react-native-svg';

const useNativeDriver = Platform.OS !== 'web';

export function useReducedMotion() {
  const [systemReduced, setSystemReduced] = useState(true);

  useEffect(() => {
    if (Platform.OS === 'web') {
      const query = window.matchMedia('(prefers-reduced-motion: reduce)');
      const update = () => setSystemReduced(query.matches);
      update();
      query.addEventListener('change', update);
      return () => query.removeEventListener('change', update);
    }
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value => { if (mounted) setSystemReduced(value); });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemReduced);
    return () => { mounted = false; sub.remove(); };
  }, []);

  return systemReduced;
}

export type MotionVariant = 'rise' | 'left' | 'right' | 'scale' | 'fade' | 'settle';
const movement: Record<MotionVariant,{x:number;y:number;scale:number;duration:number}> = {
  rise:{x:0,y:30,scale:1,duration:760},
  left:{x:-34,y:0,scale:.985,duration:870},
  right:{x:34,y:0,scale:.985,duration:870},
  scale:{x:0,y:10,scale:.94,duration:820},
  fade:{x:0,y:0,scale:1,duration:650},
  settle:{x:0,y:45,scale:.975,duration:980},
};

export function MotionPanel({ children, enabled, trigger, delay = 0, enter = false, style, variant='rise' }: {
  children: ReactNode; enabled: boolean; trigger?: number | string | boolean; delay?: number;
  enter?: boolean; style?: StyleProp<ViewStyle>; variant?:MotionVariant;
}) {
  const [progress] = useState(() => new Animated.Value(1));
  const played = useRef(false);
  const entered = useRef(false);
  const motion=movement[variant];

  useEffect(() => {
    if (!enabled || (enter ? entered.current : !played.current)) {
      played.current = true;
      progress.setValue(1);
      return;
    }
    entered.current = true;
    progress.setValue(0);
    const animation = Animated.timing(progress, { toValue: 1, duration: motion.duration, delay, easing: Easing.bezier(.16,1,.3,1), useNativeDriver, isInteraction: false });
    animation.start();
    return () => animation.stop();
  }, [delay, enabled, enter, motion, progress, trigger]);

  return <Animated.View style={[style, {
    opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [enter ? 0 : 0.5, 1] }),
    transform: [
      {translateX:progress.interpolate({inputRange:[0,1],outputRange:[motion.x,0]})},
      {translateY:progress.interpolate({inputRange:[0,1],outputRange:[enter?motion.y:motion.y*.65,0]})},
      {scale:progress.interpolate({inputRange:[0,1],outputRange:[motion.scale,1]})},
    ],
  }]}>{children}</Animated.View>;
}

export function usePulse(enabled: boolean, duration: number, replay = 0) {
  const [phase] = useState(() => new Animated.Value(0));
  useEffect(() => {
    phase.setValue(0);
    if (!enabled) return;
    const config = { duration, useNativeDriver, easing: Easing.inOut(Easing.sin), isInteraction: false };
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(phase, { ...config, toValue: 1 }),
      Animated.timing(phase, { ...config, toValue: 0 }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [duration, enabled, phase, replay]);
  return phase;
}

const art = [
  'M240 45L357 112 357 203 240 270 123 203 123 112Z M240 67L327 117 327 198 240 248 153 198 153 117Z M240 94L301 129 301 186 240 221 179 186 179 129Z M240 120v76m-39-58 78 39m-78 0 78-39',
  'M119 159Q179 76 240 159T361 159Q301 242 240 159T119 159Z M136 159Q188 99 240 159T344 159Q292 220 240 159T136 159Z M155 159Q197 121 240 159T325 159Q283 197 240 159T155 159Z',
  'M115 152c10-45 111-49 120-2 3 43-42 60-75 50-25-7-42-23-45-48Zm130-2c9-47 110-43 120 2-3 25-20 41-45 48-33 10-78-7-75-50Zm-10 4q5-10 10 0m-128-4-20-15m266 15 20-15M125 161q34-47 96-13m38 0q62-34 96 13',
  'M139 225l57-132 49 114 40-81 56 98m-196-11h190M157 190l38-84 43 103 48-69 38 69M175 214l22-57 25 57m44 0 20-41 22 41',
];

export function ProductDiagram({ index, enabled }: { index: number; enabled: boolean }) {
  const phase = usePulse(enabled, 3200);
  return <Animated.View style={[styles.fill, { transform: [{ scale: phase.interpolate({ inputRange: [0, 1], outputRange: [1, 1.065] }) }] }]}>
    <Svg width="100%" height="100%" viewBox="0 0 480 310">
      <Defs><RadialGradient id="product-glow"><Stop offset="0" stopColor="#C9A66B" stopOpacity={0.19} /><Stop offset="1" stopColor="#C9A66B" stopOpacity={0} /></RadialGradient></Defs>
      <Ellipse cx={240} cy={155} rx={204} ry={150} fill="url(#product-glow)" />
      <G fill="none" stroke="#D8B77E">
        <Ellipse cx={240} cy={155} rx={170} ry={116} opacity={0.3} strokeDasharray="2 7" />
        <Ellipse cx={240} cy={155} rx={188} ry={136} opacity={0.19} />
        <Path d="M46 156H434M240 19V291" opacity={0.21} strokeDasharray="3 7" />
        <Path d={art[index]} strokeWidth={1.65} />
      </G>
      <G fill="#E5C286"><Circle cx={52} cy={155} r={3} /><Circle cx={428} cy={155} r={3} /><Circle cx={240} cy={19} r={2} /><Circle cx={240} cy={291} r={2} /></G>
    </Svg>
  </Animated.View>;
}

const nodes = Array.from({ length: 55 }, (_, i) => {
  const angle = i * 2.399963;
  const radius = Math.sqrt((i + 0.7) / 55);
  return { x: 200 + Math.cos(angle) * radius * 160, y: 132 + Math.sin(angle) * radius * 101 };
});
const connections = nodes.flatMap((a, i) => nodes.slice(i + 1).map((b, j) => ({ a, b, to: i + j + 1 })).filter(({ b }) => Math.hypot(b.x - a.x, b.y - a.y) < 39));

export function NeuralDiagram({ stage, enabled }: { stage: number; enabled: boolean }) {
  const phase = usePulse(enabled, 2000);
  const visible = [23, 47, nodes.length][stage];
  return <Animated.View style={[styles.fill, { opacity: phase.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }]}>
    <Svg width="100%" height="100%" viewBox="0 0 400 264">
      <G stroke="#CCAC76" strokeWidth={0.8}>
        {connections.filter(({ to }) => to < visible).map(({ a, b }, i) => <Line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} opacity={0.3 + stage * 0.12} />)}
      </G>
      {nodes.map(({ x, y }, i) => <Circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 2.8 : 1.45} fill="#E8C88B" opacity={i < visible ? 0.9 : 0.11} />)}
    </Svg>
  </Animated.View>;
}

const styles = StyleSheet.create({ fill: { ...StyleSheet.absoluteFill, overflow: 'hidden' } });
