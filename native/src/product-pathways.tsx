import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { products } from './content';
import { ProductVisual } from './product-visual';
import { productHighlights } from './product-pathways-content';
import { Copy, Heading, Label, palette } from './ui';

export function ProductPathways({motion,selected,onSelect,onBack}:{motion:boolean;selected:number|null;onSelect:(index:number|null)=>void;onBack:()=>void;embedded?:boolean}){
  return <View style={s.section}>
    <Pressable accessibilityRole="button" onPress={onBack} style={s.node}><Text style={s.name}>← Back through the brain</Text></Pressable>
    <Label light>The RiAura ecosystem</Label><Heading light size={38}>Four products. One journey.</Heading>
    <Image source={require('../public/anatomy/head-journey.jpg')} resizeMode="contain" style={s.brain}/>
    <View style={s.nodes}>{products.map((item,i)=><Pressable key={item.name} accessibilityRole="button" accessibilityLabel={'Explore '+item.name} accessibilityState={{expanded:selected===i}} onPress={()=>onSelect(selected===i?null:i)} style={[s.tile,selected===i&&s.active]}><Text style={[s.name,s.tileName,selected===i&&s.activeText]}>{item.name}</Text></Pressable>)}</View>
    {selected!==null&&<View style={s.preview}><View style={s.photo}><ProductVisual index={selected} animate={motion}/></View><View style={s.copy}>
      <Label light>{products[selected].status}</Label><Heading light size={30}>{products[selected].name}</Heading><Copy light>{products[selected].description}</Copy>
      {productHighlights[selected].map(item=><Copy key={item} light>• {item}</Copy>)}
      <Pressable accessibilityRole="button" onPress={()=>onSelect(null)} style={s.node}><Text style={s.name}>Close preview</Text></Pressable>
    </View></View>}
  </View>
}
const s=StyleSheet.create({
  section:{backgroundColor:'#0b1424',padding:24,gap:16},brain:{width:'100%',height:260},
  nodes:{flexDirection:'row',flexWrap:'wrap',gap:8},node:{borderColor:'#8298b0',borderWidth:1,borderRadius:24,padding:12,minHeight:44},
  tile:{width:'48%',borderRadius:12,overflow:'hidden',borderWidth:1,borderColor:'#8298b0'},tilePhoto:{height:110},tileName:{padding:10},
  active:{backgroundColor:palette.gold,borderColor:palette.gold},name:{color:palette.paper,fontWeight:'600'},activeText:{color:palette.ink},
  preview:{backgroundColor:'#18283a',borderRadius:14,overflow:'hidden'},photo:{height:205},copy:{padding:18,gap:10},
});
