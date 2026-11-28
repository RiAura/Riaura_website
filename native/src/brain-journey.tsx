import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import type { ReactNode } from 'react';

const clamp=(value:number)=>Math.max(0,Math.min(1,value));
const smooth=(value:number,start:number,end:number)=>{const t=clamp((value-start)/(end-start));return t*t*(3-2*t)};

export function BrainJourney({motion,offset=0}:{motion:boolean;visible?:boolean;offset?:number;children?:ReactNode}){
  const {height}=useWindowDimensions();
  const travelHeight=motion?height*4:0;
  const progress=travelHeight?clamp(offset/travelHeight):0;
  const zoom=smooth(progress,0,.58);
  const neuralOpacity=smooth(progress,.27,.63)*(1-smooth(progress,.91,1)*.74);
  return <View style={{height:height+travelHeight,backgroundColor:'#0b1420'}}>
    <View style={[styles.stage,{height,top:Math.min(offset,travelHeight)}]} accessible accessibilityLabel="Journey through the brain">
      <Image source={require('../public/anatomy/head-journey.jpg')} resizeMode="cover"
        style={[styles.image,{opacity:1-smooth(progress,.25,.60),transform:[{translateY:zoom*height*.1},{scale:1+zoom*2.3}]}]}/>
      <Image source={require('../public/anatomy/neuron-microscopy.jpg')} resizeMode="cover"
        style={[styles.image,{opacity:neuralOpacity,transform:[{scale:1+smooth(progress,.38,1)*1.5}]}]}/>
    </View>
  </View>
}
const styles=StyleSheet.create({
  stage:{position:'absolute',left:0,right:0,overflow:'hidden',backgroundColor:'#0b1420'},
  image:{...StyleSheet.absoluteFill,width:'100%',height:'100%'},
});
