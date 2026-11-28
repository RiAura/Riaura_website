import { useState } from 'react';
import { Animated, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { MotionPanel, usePulse } from './motion';
import { Copy, Heading, Label, palette as c } from './ui';

import { neuroChapterAt, neuroChapters as phases, neuroLevels } from './neuro-content';

export function Neuroplasticity({ motion, visible, row, scrollProgress }: {
  motion: boolean; visible: boolean; row: boolean; scrollProgress: number;
}) {
  const [selection, setSelection] = useState<number | null>(null);
  const [replay, setReplay] = useState(0);
  const [wasVisible, setWasVisible] = useState(visible);
  if (visible !== wasVisible) {
    setWasVisible(visible);
    if (!visible) setSelection(null);
  }

  const scrollLevel = motion && visible ? scrollProgress : 0;
  const stage = selection ?? neuroChapterAt(scrollLevel);
  const level = selection === null ? scrollLevel : neuroLevels[selection];
  const phase = usePulse(motion && visible && level > 0, 1200, replay);
  const opacity = phase.interpolate({
    inputRange: [0, 1],
    outputRange: [.22 + level * .31, .22 + level * .78],
  });
  const [, title, description] = phases[stage];
  return <View style={[s.card, row && s.row]}>
    <View style={s.diagram} accessible={false} aria-hidden pointerEvents="none">
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: motion ? opacity : .22 + level * .78 }]}>
        <Image source={require('../public/anatomy/neuron-microscopy.jpg')} resizeMode="cover" style={s.image}/>
      </Animated.View>
    </View>
    <View style={s.content}>
      <Label light>Neuroplasticity</Label>
      <View style={s.controls}>
        {phases.map(([label], i) => <Pressable key={label} accessibilityRole="button" aria-pressed={stage === i}
          accessibilityState={Platform.OS === 'web' ? undefined : { selected: stage === i }}
          onPress={() => { setSelection(i); setReplay(count => count + 1); }} style={[s.choice, stage === i && s.selected]}>
          <Text style={[s.name, stage === i && s.selectedName]}>{label}</Text>
        </Pressable>)}
      </View>
      <MotionPanel enabled={motion} trigger={stage} style={s.chapter}>
        <Heading light size={row ? 40 : 32}>{title}</Heading>
        <Copy light>{description}</Copy>
      </MotionPanel>
      <Text style={s.note}>Conceptual illustration of neural connections.</Text>
    </View>
  </View>;
}

const s = StyleSheet.create({
  card: { backgroundColor: '#161D23', borderRadius: 6, overflow: 'hidden', marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'stretch' },
  diagram: { flexGrow: 1, flexBasis: '46%', minHeight: 300, backgroundColor: '#10181F',overflow:'hidden' },
  image:{width:'100%',height:'100%'},
  content: { flexGrow: 1, flexBasis: '54%', minWidth: 0, gap: 13, padding: 23 },
  controls: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  choice: { minHeight: 44, paddingHorizontal: 11, paddingVertical: 9, justifyContent: 'center', borderColor: '#86998B', borderWidth: 1, borderRadius: 4 },
  selected: { borderColor: c.gold, backgroundColor: c.gold },
  name: { color: c.paper, fontSize: 12, fontWeight: '700' },
  selectedName: { color: c.ink },
  chapter: { gap: 8 },
  note: { color: '#ACBEB2', fontSize: 12 },
});
