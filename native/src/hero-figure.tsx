import { Animated, Image, StyleSheet, View } from 'react-native';
import { usePulse } from './motion';

export function HeroFigure({ motion }: { motion: boolean }) {
  const phase = usePulse(motion, 6400);
  const scale = phase.interpolate({ inputRange: [0, 1], outputRange: [1, 1.065] });
  return <View testID="hero-field" style={styles.frame}>
    <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale }] }]}>
      <Image source={require('../assets/lifelong-learning.jpg')} resizeMode="cover"
        accessibilityLabel="A child, an adult and an older adult exploring a cognitive reasoning activity together"
        accessible style={styles.portrait} />
    </Animated.View>
  </View>;
}

const styles = StyleSheet.create({
  frame: { flex: 1, width: '100%', overflow: 'hidden', backgroundColor: '#101B17' },
  portrait: { width: '100%', height: '100%' },
});
