import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import AtlasArt from './atlas-art';
import { regions } from './atlas-model';
import { MotionPanel } from './motion';
import { Copy, Heading, Label, palette as c } from './ui';

export function Atlas({ motion, visible, row }: { motion: boolean; visible: boolean; row: boolean }) {
  const [index, setIndex] = useState(0);
  const region = regions[index];
  return <View style={[s.shell, row && s.row]}>
    <View style={s.art}>
      <AtlasArt index={index} animate={motion && visible} />
      {Platform.OS === 'web' && <Text pointerEvents="none" style={s.hint}>Drag to rotate</Text>}
    </View>
    <View style={s.content}>
      <Label light>Brain atlas</Label>
      <MotionPanel enabled={motion} trigger={index}>
        <Heading light size={row ? 44 : 34}>{region.name}</Heading>
        <Copy light>{region.summary}</Copy>
      </MotionPanel>
      <View style={s.choices}>
        {regions.map(({ name }, i) => <Pressable key={name} accessibilityRole="button" aria-pressed={index === i}
          accessibilityState={Platform.OS === 'web' ? undefined : { selected: index === i }}
          onPress={() => setIndex(i)} style={[s.choice, index === i && s.selected]}>
          <Text style={[s.name, index === i && s.selectedName]}>{name}</Text>
        </Pressable>)}
      </View>
      <Text style={s.note}>Illustrative view of six brain regions.</Text>
    </View>
  </View>;
}

const s = StyleSheet.create({
  shell: { backgroundColor: '#142722', borderRadius: 6, overflow: 'hidden', marginTop: 10 },
  row: { flexDirection: 'row' },
  art: { flexGrow: 1, flexBasis: '48%', minHeight: 275, backgroundColor: '#101D1A' },
  content: { flexGrow: 1, flexBasis: '52%', minWidth: 0, gap: 11, padding: 23 },
  hint: { position: 'absolute', bottom: 13, alignSelf: 'center', color: '#B8C9BE', fontSize: 12 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  choice: { borderColor: '#81968B', borderWidth: 1, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 7, minHeight: 44, justifyContent: 'center' },
  selected: { backgroundColor: c.gold, borderColor: c.gold },
  name: { color: c.paper, fontSize: 12, fontWeight: '700' },
  selectedName: { color: c.ink },
  note: { color: '#B8C9BE', fontSize: 12 },
});
