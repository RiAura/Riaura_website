import { Animated, Image, StyleSheet, View } from 'react-native';
import { usePulse } from './motion';

const photos = [
  require('../assets/assessment-concept.jpg'),
  require('../assets/labs-concept.jpg'),
  require('../assets/lens-concept.jpg'),
  require('../assets/gym-concept.jpg'),
];

export function ProductVisual({ index, animate }: { index: number; animate: boolean }) {
  const phase = usePulse(animate, 5800);
  const scale = phase.interpolate({ inputRange: [0,1], outputRange: [1,1.07] });
  return <View style={styles.frame}>
    <Animated.View style={[StyleSheet.absoluteFill,{transform:[{scale}]}]}>
      <Image source={photos[index]} resizeMode="cover" style={styles.image} accessible={false} />
    </Animated.View>
  </View>;
}

const styles=StyleSheet.create({
  frame:{flex:1,overflow:'hidden',backgroundColor:'#172421'},
  image:{width:'100%',height:'100%'},
});
