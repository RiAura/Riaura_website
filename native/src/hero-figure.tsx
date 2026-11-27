import { Animated, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { brainPoints, project } from './atlas-model';
import { usePulse } from './motion';

const silhouette = 'M110 760L150 560C160 500 150 470 165 430C175 400 195 372 230 352C280 330 340 328 372 348C384 372 386 396 392 414C396 424 402 432 408 440C418 458 430 478 436 494C432 500 424 502 416 504C416 512 414 518 418 526C424 534 416 540 418 546C420 556 414 562 416 572C418 586 406 604 384 616C366 626 352 628 342 624C342 650 350 676 372 700C420 720 500 730 560 760Z';
const nerves = [
  'M192 440C200 500 215 560 205 630S175 720 160 760',
  'M205 560C250 580 300 600 330 650',
  'M202 600C250 640 330 690 420 735',
  'M210 640C170 660 140 700 120 750',
  'M200 500C240 520 290 520 330 560',
  'M215 590C240 620 270 650 280 700',
];
const particles = brainPoints.filter((_, i) => i % 3 === 0).map(point => project(point, -0.35));

export function HeroFigure({ motion }: { motion: boolean }) {
  const phase = usePulse(motion, 2900);
  const intensity = phase.interpolate({ inputRange: [0, 1], outputRange: [0.57, 1] });
  const lift = phase.interpolate({ inputRange: [0, 1], outputRange: [0, -10] });

  return <View accessible accessibilityRole="image" accessibilityLabel="Illustrated profile beneath a gold neural point cloud"
    pointerEvents="none" style={styles.figure}>
    <Svg width="100%" height="100%" viewBox="0 0 560 760">
      <Defs>
        <LinearGradient id="profile" x1="0" x2="1" y1="0" y2="1">
          <Stop offset="0" stopColor="#335360" /><Stop offset="0.53" stopColor="#172A33" /><Stop offset="1" stopColor="#0A1118" />
        </LinearGradient>
      </Defs>
      <Path d={silhouette} fill="url(#profile)" stroke="#57737C" strokeWidth={1} />
      <Path d="M356 446q29-18 49 7m-46 4q18 13 36-1M388 573q14-7 25-6" stroke="#739096" fill="none" opacity={0.48} strokeWidth={2} />
      <G stroke="#E99636" fill="none" strokeWidth={3} opacity={0.24}>
        {nerves.map(path => <Path key={path} d={path} />)}
      </G>
    </Svg>
    <Animated.View testID="hero-field" style={[styles.overlay, { opacity: intensity, transform: [{ translateY: lift }] }]}>
      <Svg width="100%" height="100%" viewBox="0 0 560 760">
        <Defs><RadialGradient id="neural-halo">
          <Stop offset="0" stopColor="#FFDB84" stopOpacity={0.48} />
          <Stop offset="1" stopColor="#FFDB84" stopOpacity={0} />
        </RadialGradient></Defs>
        <Ellipse cx={283} cy={259} rx={245} ry={154} fill="url(#neural-halo)" />
        <G stroke="#A6651B" strokeWidth={0.8} opacity={0.34} fill="none">
          <Ellipse cx={283} cy={263} rx={215} ry={131} strokeDasharray="2 6" />
          <Path d="M92 286q200-161 380-33M101 305q215 112 362-87" strokeDasharray="3 5" />
        </G>
        {particles.map(({ x, y, perspective }, i) => <Circle key={i} cx={283 + x * 1.75} cy={268 + y * 1.65}
          r={perspective * (i % 9 === 0 ? 2.9 : 1.85)} fill={i % 3 === 0 ? '#A55811' : '#CF9130'} opacity={0.76} />)}
        <G stroke="#FFBD62" fill="none" strokeWidth={2.3} strokeLinecap="round">
          {nerves.map(path => <Path key={path} d={path} strokeDasharray="4 12" />)}
        </G>
      </Svg>
    </Animated.View>
  </View>;
}

const styles = StyleSheet.create({
  figure: { flex: 1, width: '100%' },
  overlay: { ...StyleSheet.absoluteFill },
});
