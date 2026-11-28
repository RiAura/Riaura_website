import { StyleSheet, Text, View } from 'react-native';
import { products } from './content';
import { Action, Copy, Heading, Label, palette as c } from './ui';

const productRoles = {
  assessment: 'Start with a Cognitive Passport that explains the attention, memory, reasoning and decision-making tasks you completed and how to read the results.',
  labs: 'Find games and activities suited to your age and interests, from memory games to logic challenges. Where available, assessment information can help guide your choices.',
  lens: 'RiAura View is a wearable concept exploring patterns in attention-related tasks, sleep and heart rate variability. Any role for View in My RiAura depends on wearable development and integration.',
  gym: 'For adults 18 and older, RiAura Gym brings movement, coordination and cognitive activity together through guided physical experiences.',
};

const futureDashboard = [
  ['Your starting point', 'Find an age pathway and explore activities that suit your interests, from parent-guided play to learning in adulthood.'],
  ['Your Cognitive Passport', 'Revisit the dimensions explored in a completed RiAura Assessment and the guidance that puts those results in context.'],
  ['Your activities', 'See the RiAura Labs activities you have tried and discover what you might like to explore next.'],
  ['Your progress over time', 'Reflect on participation, consistency and performance on specific activities.'],
  ['Your next step', 'Choose from suitable activities and experiences as they become available for your age pathway.'],
  ['Your choices about sharing', 'Connected experiences will depend on appropriate permissions, including parent or guardian involvement where needed.'],
] as const;

const journeySteps = [
  'Choose an age pathway and start with an activity that interests you.',
  'When RiAura Assessment is available to you, use your Cognitive Passport to understand the specific tasks and dimensions you explored.',
  'Return to activities you enjoy, reflect on your participation and decide what you would like to try next.',
];

export function MyRiAura({ wide }: { wide: boolean }) {
  const sectionSize = wide ? 37 : 29;
  return <View style={s.page}>
    <View style={s.hero}>
      <Label light>Future vision · In development</Label>
      <Heading light size={wide ? 48 : 34}>A home for your RiAura journey.</Heading>
      <Copy light>My RiAura is the planned place to connect what you learn about yourself with what you choose to explore next. The idea is simple. Start with experiences suited to your stage of life, find activities you want to return to and see how your participation changes over time.</Copy>
      <View style={s.pill}><Text style={s.pillText}>Understand · Engage · Observe · Integrate</Text></View>
    </View>

    <Label>The RiAura ecosystem</Label>
    <Heading size={sectionSize}>What each experience brings.</Heading>
    <View style={s.grid}>{products.map(product => <View key={product.detail} style={[s.card, wide && s.half]}>
      <Label>{product.verb}</Label>
      <Heading size={25}>{product.name}</Heading>
      <Copy>{productRoles[product.detail]}</Copy>
      <Action label={'Explore ' + product.name} href={`/detail/${product.detail}`} mode="plain" />
    </View>)}</View>

    <View style={s.section}>
      <Label>The planned dashboard</Label>
      <Heading size={sectionSize}>Pick up where you left off.</Heading>
      <Copy>The dashboard would bring your assessment information and activity history into one place, with guidance for reading results and finding suitable activities.</Copy>
      <View style={s.grid}>{futureDashboard.map(([name, body]) => <View style={[s.area, wide && s.half]} key={name}>
        <Heading size={23}>{name}</Heading><Copy>{body}</Copy>
      </View>)}</View>
    </View>

    <View style={s.journey}>
      <Label>An example journey</Label>
      <Heading size={sectionSize}>From curiosity to a regular practice.</Heading>
      {journeySteps.map((line, index) => <View key={line} style={s.step}>
        <Text style={s.stepNumber}>{index + 1}.</Text><Copy style={s.stepCopy}>{line}</Copy>
      </View>)}
    </View>

    <View style={s.section}>
      <Label>Development and availability</Label>
      <Heading size={sectionSize}>How to read the vision.</Heading>
      <Copy>A Cognitive Passport reflects performance on selected tasks at a point in time. Progress in a RiAura Labs activity describes that activity. RiAura’s current roadmap places My RiAura in the integration phase. Availability depends on the products, permissions and connections it brings together.</Copy>
      <View style={s.actions}><Action label="Explore the RiAura roadmap" href="/detail/roadmap" /><Action label="Talk to our team" href="/detail/contact" mode="plain" /></View>
    </View>
  </View>;
}

const s=StyleSheet.create({
  page:{gap:18},hero:{backgroundColor:'#142831',borderRadius:18,padding:26,gap:18},pill:{alignSelf:'flex-start',borderColor:'#7e9a9c',borderWidth:1,borderRadius:40,paddingVertical:10,paddingHorizontal:14},pillText:{color:'#dcc49a',fontSize:12,fontWeight:'600'},
  grid:{flexDirection:'row',flexWrap:'wrap',gap:12},card:{width:'100%',padding:20,gap:12,borderRadius:12,borderColor:'#c8d6cd',borderWidth:1,backgroundColor:'#f6f8f1'},half:{width:'48%',flexGrow:1},section:{gap:16,paddingVertical:20},area:{width:'100%',padding:18,gap:8,borderTopColor:'#a7b8a9',borderTopWidth:1},journey:{padding:22,gap:16,backgroundColor:c.sage,borderRadius:14},step:{flexDirection:'row',alignItems:'flex-start',gap:14},stepNumber:{fontSize:14,lineHeight:24,color:'#806134',fontWeight:'700',minWidth:24},stepCopy:{flex:1},actions:{flexDirection:'row',flexWrap:'wrap',gap:10},
});
