import { useEffect, useState } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import { regions } from './atlas-model';
import { MotionPanel, usePulse } from './motion';

const views = [
  require('../public/anatomy/view-0.png'),
  require('../public/anatomy/view-1.png'),
  require('../public/anatomy/view-2.png'),
  require('../public/anatomy/view-3.png'),
  require('../public/anatomy/view-4.png'),
  require('../public/anatomy/view-5.png'),
];
const internalView = require('../public/anatomy/view-inside.png');

export default function AtlasArt({ index, animate, zoom, inside }: { index: number; animate: boolean; zoom: boolean; inside: boolean }) {
  const phase = usePulse(animate, 4400);
  const scale = phase.interpolate({ inputRange: [0, 1], outputRange: [1, 1.045] });
  const [zoomScale] = useState(() => new Animated.Value(1));
  useEffect(() => {
    if (!animate) { zoomScale.setValue(zoom ? 1.65 : 1); return; }
    const transition = Animated.timing(zoomScale,{toValue:zoom?1.65:1,duration:650,useNativeDriver:true,isInteraction:false});
    transition.start();
    return () => transition.stop();
  },[zoom,animate,zoomScale]);
  return <View style={styles.stage}>
    <MotionPanel style={StyleSheet.absoluteFill} enabled={animate} trigger={inside ? 'inside' : index}>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale: Animated.multiply(scale,zoomScale) }] }]}>
        <Image source={inside ? internalView : views[index]} resizeMode={inside ? 'contain' : 'cover'} accessible
          accessibilityLabel={inside ? 'Corpus callosum, thalamus and hippocampus inside the brain' : regions[index].name + ' highlighted on the anatomical brain'}
          style={styles.image} />
      </Animated.View>
    </MotionPanel>
  </View>;
}

const styles = StyleSheet.create({
  stage: { position:'absolute', top:0, right:0, bottom:0, left:0, backgroundColor: '#142024', overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
});
