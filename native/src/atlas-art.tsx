import { Animated, StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, Line } from 'react-native-svg';
import { brainPoints, project, regions } from './atlas-model';
import { usePulse } from './motion';

export default function AtlasArt({ index, animate }: { index: number; animate: boolean }) {
  const { color, angle } = regions[index];
  const phase = usePulse(animate, 3200);
  const rotateY = phase.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '11deg'] });
  return <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ perspective: 620 }, { rotateY }] }]}><Svg width="100%" height="100%" viewBox="-180 -123 360 246" accessible={false}>
    <Ellipse cx={0} cy={0} rx={151} ry={108} fill="none" stroke="#B8AB83" opacity={0.4} strokeDasharray="2 5" />
    <Line x1={-165} x2={165} y1={0} y2={0} stroke="#B8AB83" opacity={0.25} strokeDasharray="3 6" />
    {brainPoints.filter((_, i) => i % 2 === 0).map((point, i) => {
      const { x, y, perspective } = project(point, angle);
      return <Circle key={i} cx={x} cy={y} r={(point.region === index ? 2 : 1) * perspective}
        opacity={point.region === index ? 0.88 : 0.49} fill={point.region === index ? color : '#638276'} />;
    })}
  </Svg></Animated.View>;
}
