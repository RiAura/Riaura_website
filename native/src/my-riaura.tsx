import { StyleSheet, Text, View } from 'react-native';
import { Action, Copy, Heading, Label, palette as c } from './ui';

const tools = [
  { number:'01', name:'RiAura Assessment', verb:'Understand', description:'Return to your Cognitive Passport and explore what selected tasks reveal about your attention, memory, reasoning and decision-making at that moment.', href:'/detail/assessment' },
  { number:'02', name:'RiAura Labs', verb:'Engage', description:'Discover age-appropriate games and cognitive activities, record participation and build a routine that fits your interests.', href:'/detail/labs' },
  { number:'03', name:'RiAura View', verb:'Observe', description:'Where supported, review wearable information and personal patterns alongside your activity history, with clear explanations of measurement limits.', href:'/detail/lens' },
  { number:'04', name:'RiAura Gym', verb:'Integrate', description:'For adults, connect movement and coordination experiences with your broader cognitive engagement journey as suitable sessions become available.', href:'/detail/gym' },
] as const;
const areas=[
  ['Your profile','A personal starting point with age pathway, goals and preferences.'],
  ['Your Cognitive Passport','A clear record of completed assessments, measured dimensions and guidance for interpreting the results.'],
  ['Your activity journal','A record of games, challenges and sessions, with suggestions for exploring something new.'],
  ['Your progress','A timeline of participation and task-specific trends that helps you reflect on consistency without reducing your potential to a score.'],
  ['Your next steps','Suitable activities based on preferences, age and available information, with the freedom to choose what you do next.'],
  ['Your permissions','A planned way to manage information you share and access to connected experiences, including appropriate guardian permissions.'],
] as const;

export function MyRiAura({wide}:{wide:boolean}){
  return <View style={s.page}>
    <View style={s.hero}>
      <Label light>Future vision · In development</Label>
      <Heading light size={wide?48:34}>One place for your whole journey.</Heading>
      <Copy light>My RiAura is envisioned as your personal digital home for lifelong cognitive engagement. It brings the four RiAura experiences together, helping you understand where you are, discover meaningful next steps and reflect on your growth over time.</Copy>
      <View style={s.pill}><Text style={s.pillText}>Understand · Engage · Observe · Integrate</Text></View>
    </View>
    <Label>Connected experiences</Label>
    <Heading size={wide?37:29}>Four ways to explore your potential.</Heading>
    <View style={s.grid}>{tools.map(item=><View key={item.number} style={[s.card,wide&&s.half]}>
      <Label>{item.number} · {item.verb}</Label><Heading size={25}>{item.name}</Heading><Copy>{item.description}</Copy>
      <Action label={'Explore '+item.name} href={item.href} mode="plain"/>
    </View>)}</View>
    <View style={s.section}>
      <Label>Your future dashboard</Label><Heading size={wide?37:29}>Designed around you.</Heading>
      <Copy>Rather than scattering reports, activities and personal information across different experiences, the planned dashboard will help you see the parts of your journey that matter to you.</Copy>
      <View style={s.grid}>{areas.map(([name,body])=><View style={[s.area,wide&&s.half]} key={name}><Heading size={23}>{name}</Heading><Copy>{body}</Copy></View>)}</View>
    </View>
    <View style={s.journey}>
      <Label>How the journey connects</Label><Heading size={wide?37:29}>Start anywhere. Keep growing.</Heading>
      {['Choose an age-appropriate pathway and your personal interests.','Explore selected cognitive dimensions with RiAura Assessment when available.','Find suitable activities in RiAura Labs and build a sustainable routine.','Reflect on participation and available insights from RiAura View or RiAura Gym.','Revisit your goals and choose your next step.'].map((line,i)=><View key={line} style={s.step}><Text style={s.stepNumber}>{String(i+1).padStart(2,'0')}</Text><Copy style={s.stepCopy}>{line}</Copy></View>)}
      <Copy>There is no required order, competition or promise of improvement. Each experience has its own suitability and availability.</Copy>
    </View>
    <View style={s.section}>
      <Label>Built on trust</Label><Heading size={wide?37:29}>Your information, your journey.</Heading>
      <Copy>The future platform will be designed around informed choice, appropriate age and guardian permissions, and meaningful explanations of what information can and cannot tell you. My RiAura is not a medical diagnosis, an IQ score or a substitute for qualified professional advice.</Copy>
      <Copy>Features described here are planned, not currently guaranteed. They will be introduced as the underlying products, safeguards and integrations become ready.</Copy>
      <View style={s.actions}><Action label="Explore the RiAura roadmap" href="/detail/roadmap"/><Action label="Talk to our team" href="/detail/contact" mode="plain"/></View>
    </View>
  </View>;
}
const s=StyleSheet.create({
  page:{gap:18},hero:{backgroundColor:'#142831',borderRadius:18,padding:26,gap:18},pill:{alignSelf:'flex-start',borderColor:'#7e9a9c',borderWidth:1,borderRadius:40,paddingVertical:10,paddingHorizontal:14},pillText:{color:'#dcc49a',fontSize:12,fontWeight:'600'},
  grid:{flexDirection:'row',flexWrap:'wrap',gap:12},card:{width:'100%',padding:20,gap:12,borderRadius:12,borderColor:'#c8d6cd',borderWidth:1,backgroundColor:'#f6f8f1'},half:{width:'48%',flexGrow:1},section:{gap:16,paddingVertical:20},area:{width:'100%',padding:18,gap:8,borderTopColor:'#a7b8a9',borderTopWidth:1},journey:{padding:22,gap:16,backgroundColor:c.sage,borderRadius:14},step:{flexDirection:'row',alignItems:'flex-start',gap:14},stepNumber:{fontSize:14,color:'#806134',fontWeight:'700',minWidth:24},stepCopy:{flex:1},actions:{flexDirection:'row',flexWrap:'wrap',gap:10},
});
