import { Animated, Image, StyleSheet, View } from 'react-native';
import { usePulse } from './motion';

export function HeroFigure({ motion }: { motion: boolean }) {
  const phase = usePulse(motion, 6400);
  const scale = phase.interpolate({ inputRange: [0, 1], outputRange: [1, 1.045] });
  const drift = phase.interpolate({inputRange:[0,1],outputRange:[0,-9]});
  return <View testID="hero-field" style={styles.frame}>
    <View pointerEvents="none" style={styles.orbit} testID="hero-orbit"><View style={styles.orbitInner}/></View>
    <Animated.View pointerEvents="none" style={[styles.halo,{opacity:phase.interpolate({inputRange:[0,1],outputRange:[.45,.85]}),transform:[{scale}]}]} testID="hero-halo"/>
    <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale },{translateY:drift}] }]}>
      <Image source={require('../assets/core-growth-portrait.png')} resizeMode="contain"
        accessibilityLabel="A sculptural human head with a glowing golden brain and growing green leaves"
        accessible style={styles.portrait} />
    </Animated.View>
    {[0,1,2,3,4,5].map(i=><View pointerEvents="none" key={i} testID={`hero-spark-${i}`} style={[styles.spark,{left:`${18+i*12}%`,top:`${12+(i*19)%64}%`}]} />)}
  </View>;
}

const styles = StyleSheet.create({
  frame: { flex: 1, width: '100%', overflow: 'hidden' },
  portrait: { width: '100%', height: '100%' },
  orbit:{position:'absolute',top:'12%',left:'12%',right:'12%',bottom:'12%',borderWidth:1,borderColor:'#b4c3ad',borderRadius:999,justifyContent:'center',alignItems:'center'},
  orbitInner:{width:'80%',height:'80%',borderWidth:1,borderColor:'#dbd7c2',borderRadius:999},
  halo:{position:'absolute',top:'21%',left:'20%',width:'60%',height:'58%',backgroundColor:'#e6efd8',borderRadius:999},
  spark:{position:'absolute',width:6,height:6,borderRadius:6,backgroundColor:'#d8ad57'},
});
