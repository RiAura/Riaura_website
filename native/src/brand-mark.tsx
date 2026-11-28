import { Image, StyleSheet, Text, View } from 'react-native';

export function BrandMark({full=false}:{full?:boolean}){
  if(full)return <Image source={require('../assets/riaura-logo.png')} accessibilityLabel="RiAura — Beyond Awakening" resizeMode="contain" style={s.full}/>;
  return <View style={s.row}>
    <Image source={require('../assets/riaura-mark.png')} accessible={false} resizeMode="contain" style={s.mark}/>
    <View><Text style={s.name}>Ri<Text style={s.gold}>Aura</Text></Text><Text style={s.tag}>BEYOND AWAKENING</Text></View>
  </View>
}
const s=StyleSheet.create({
  row:{flexDirection:'row',alignItems:'center',gap:9},mark:{width:51,height:51,borderRadius:26},
  name:{fontFamily:'serif',fontSize:31,letterSpacing:-1.3,color:'#172b39',lineHeight:33},gold:{color:'#9b713e'},
  tag:{fontSize:7.5,fontWeight:'600',letterSpacing:1.1,color:'#6b604d'},
  full:{width:148,height:186,borderRadius:12},
});
