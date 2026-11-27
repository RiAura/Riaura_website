import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import AtlasArt from './atlas-art';
import { regions } from './atlas-model';
import { MotionPanel } from './motion';
import { Copy, Heading, Label, palette as c } from './ui';

export function Atlas({ motion, visible, row }: { motion: boolean; visible: boolean; row: boolean }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [inside, setInside] = useState(false);
  const region = regions[index];
  const chooseRegion = (next: number) => {
    setIndex(next);
    setInside(false);
  };
  return <View style={[s.shell, row && s.row]}>
    <View style={s.art}>
      <AtlasArt index={index} animate={motion && visible} zoom={zoom} inside={inside} />
      {Platform.OS === 'web' && <Text pointerEvents="none" style={s.hint}>Drag to rotate</Text>}
    </View>
    <View style={s.content}>
      <View style={s.counter}>
        <Label light>Brain atlas</Label>
        <Text style={s.note}>{index + 1} / {regions.length}</Text>
      </View>
      <MotionPanel enabled={motion} trigger={index}>
        <Heading light size={row ? 44 : 34}>{region.name}</Heading>
        <Copy light>{region.summary}</Copy>
      </MotionPanel>
      <View style={s.choices}>
        <Pressable accessibilityRole="button" accessibilityLabel="Previous region" style={s.choice}
          onPress={() => chooseRegion((index + regions.length - 1) % regions.length)}><Text style={s.name}>←</Text></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Next region" style={s.choice}
          onPress={() => chooseRegion((index + 1) % regions.length)}><Text style={s.name}>→</Text></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={zoom ? 'Zoom out' : 'Zoom into region'} aria-pressed={zoom}
          style={[s.choice, zoom && s.selected]} onPress={() => { setInside(false); setZoom(!zoom); }}>
          <Text style={[s.name, zoom && s.selectedName]}>{zoom ? '− Zoom out' : '+ Explore closer'}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" aria-pressed={inside} style={[s.choice, inside && s.selected]}
          onPress={() => { setZoom(false); setInside(!inside); }}>
          <Text style={[s.name, inside && s.selectedName]}>{inside ? 'Return to surface' : 'Inside the brain'}</Text>
        </Pressable>
      </View>
      <View style={s.choices}>
        {regions.map(({ name }, i) => <Pressable key={name} accessibilityRole="button" aria-pressed={index === i}
          accessibilityState={Platform.OS === 'web' ? undefined : { selected: index === i }}
          onPress={() => chooseRegion(i)} style={[s.choice, index === i && s.selected]}>
          <Text style={[s.name, index === i && s.selectedName]}>{name}</Text>
        </Pressable>)}
      </View>
      <Text style={s.note}>{inside ? 'Internal anatomy · corpus callosum, thalamus and hippocampus.' : 'Illustrative view of six brain regions.'}</Text>
    </View>
  </View>;
}

const s = StyleSheet.create({
  shell: { backgroundColor: '#182226', borderRadius: 12, overflow: 'hidden', marginTop: 10 },
  row: { flexDirection: 'row' },
  art: { flexGrow: 1, flexBasis: '48%', minHeight: 365, backgroundColor: '#10181F' },
  content: { flexGrow: 1, flexBasis: '52%', minWidth: 0, gap: 11, padding: 26 },
  counter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  hint: { position: 'absolute', bottom: 13, alignSelf: 'center', color: '#B8C9BE', fontSize: 12 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  choice: { backgroundColor:'#213033', borderColor: '#425454', borderWidth: 1, borderRadius: 22, paddingHorizontal: 13, paddingVertical: 7, minHeight: 44, justifyContent: 'center' },
  selected: { backgroundColor: c.gold, borderColor: c.gold },
  name: { color: c.paper, fontSize: 12, fontWeight: '700' },
  selectedName: { color: c.ink },
  note: { color: '#B8C9BE', fontSize: 12 },
});
