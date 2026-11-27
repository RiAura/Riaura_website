import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Head } from 'expo-router/head';
import type { Metadata } from 'expo-router/server';
import { Animated, Image, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, type ViewStyle, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { audiences, journey, products, science, stages } from '../content';
import { Action, Copy, Heading, Label, palette as c, serif } from '../ui';
import { HeroField, MotionPanel, ProductDiagram, useReducedMotion } from '../motion';
import { Neuroplasticity } from '../neuro';
import { Atlas } from '../atlas';

const title = 'RiAura — Beyond Awakening';
const description = 'An integrated human intelligence ecosystem. Understand your mind, engage it, and keep growing at every stage of life.';

export function generateMetadata(): Metadata {
  return { title, description };
}

const nav = [['Ecosystem', 'ecosystem'], ['Assessment', 'products'], ['Labs', 'products'], ['Lens', 'products'], ['Gym', 'products'], ['Explore by Age', 'age'], ['Learn', 'learn'], ['For You', 'audiences'], ['Events', 'events'], ['About', 'about']] as const;
type Section = 'top' | typeof nav[number][1];

export default function Landing() {
  const { width, fontScale } = useWindowDimensions();
  const wide = width >= 1040 && fontScale <= 1.25;
  const medium = width >= 690 && fontScale <= 1.35;
  const gutter = width >= 1440 ? 72 : medium ? 40 : width < 370 ? 20 : 24;
  const [product, setProduct] = useState(0);
  const [stage, setStage] = useState(0);
  const [menu, setMenu] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const motion = !reducedMotion && !paused;
  const [progress] = useState(() => new Animated.Value(0));
  const [visible, setVisible] = useState<Partial<Record<Section, boolean>>>({ top: true });
  const active = useRef(visible);
  const [seen, setSeen] = useState<Partial<Record<Section, boolean>>>({});
  const visited = useRef(seen);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const sections = useRef<Partial<Record<Section, { y: number; height: number }>>>({});
  const selected = products[product];
  const [age, stageName, stageTitle, stageCopy] = stages[stage];

  function updateScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const y = contentOffset.y;
    const height = layoutMeasurement.height;
    progress.setValue(Math.max(0, Math.min(1, y / Math.max(1, contentSize.height - height))));
    const next: Partial<Record<Section, boolean>> = {};
    const newlySeen: Partial<Record<Section, boolean>> = {};
    let visibleChanged = false;
    let newSection = false;
    for (const section of Object.keys(sections.current) as Section[]) {
      const region = sections.current[section]!;
      next[section] = y + height > region.y && y < region.y + region.height;
      if (next[section] !== active.current[section]) visibleChanged = true;
      if (!visited.current[section] && y + height * 0.82 > region.y && y < region.y + region.height) {
        newlySeen[section] = true;
        newSection = true;
      }
    }
    if (visibleChanged) { active.current = next; setVisible(next); }
    if (newSection) { visited.current = { ...visited.current, ...newlySeen }; setSeen(visited.current); }
  }

  function go(section: Section, index?: number) {
    if (index !== undefined) setProduct(index);
    setMenu(false);
    requestAnimationFrame(() => scroll.current?.scrollTo({ y: sections.current[section]?.y ?? 0, animated: motion }));
  }

  function band(section: Section, content: ReactNode, style?: ViewStyle) {
    return <View nativeID={section} onLayout={event => { sections.current[section] = event.nativeEvent.layout; }} style={[s.band, style]}>
      <MotionPanel style={[s.wrap, { paddingHorizontal: gutter }]} enter enabled={section !== 'top' && motion && !!seen[section]}>{content}</MotionPanel>
    </View>;
  }

  const titleSize = wide ? 66 : medium ? 54 : width < 370 ? 43 : 48;
  const navButtons = nav.map(([label, target], index) => <Pressable key={label} accessibilityRole="button"
    onPress={() => go(target, target === 'products' ? index - 1 : undefined)} style={s.navItem}>
    <Text style={s.navText}>{label}</Text>
  </Pressable>);
  const heroSize = Math.min(width - gutter * 2, wide ? 650 : medium ? 720 : 500);

  return <SafeAreaView style={s.safe} edges={['top', 'left', 'right', 'bottom']}>
    <Head><title>{title}</title><meta name="description" content={description} /></Head>
    <View pointerEvents="none" aria-hidden style={s.progressTrack}>
      <Animated.View style={[s.progressLine, { transform: [{ scaleX: progress }] }]} />
    </View>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" style={s.safe} onScroll={updateScroll} scrollEventThrottle={32}>
      {band('top', <>
        <View style={s.header}>
          <Pressable onPress={() => go('top')} accessibilityRole="button" accessibilityLabel="RiAura home" style={s.brand}>
            <View accessible={false} style={s.logo}><View style={s.logoInner} /></View>
            <Text style={s.wordmark}>RiAura</Text>
          </Pressable>
          {width >= 1450 && wide ? <View style={s.navigation}>{navButtons}</View> : <View><Action label={menu ? 'Close menu' : 'Menu'} mode="plain" expanded={menu} onPress={() => setMenu(!menu)} /></View>}
          {wide && <View><Action label="Start your assessment" href="/detail/assessment" /></View>}
        </View>
        {menu && !(width >= 1450 && wide) && <View style={s.menu}>{navButtons}</View>}
        <View style={[s.hero, wide && s.row]}>
          <View style={[s.heroCopy, wide && s.flex]}>
            <MotionPanel enter enabled={motion && !seen.ecosystem}><Label>Integrated human intelligence ecosystem</Label></MotionPanel>
            <MotionPanel enter enabled={motion && !seen.ecosystem} delay={95}><Heading size={wide ? Math.min(110, width * 0.075) : medium ? 88 : width < 370 ? 52 : 62} style={s.heroTitle}>
              Beyond{'\n'}<Text style={s.heroItalic}>Awakening.</Text>
            </Heading></MotionPanel>
            <MotionPanel enter enabled={motion && !seen.ecosystem} delay={190}><Copy style={s.heroLead}>Understand your mind, engage it, and keep growing at every stage of life.</Copy></MotionPanel>
            <MotionPanel style={s.actions} enter enabled={motion && !seen.ecosystem} delay={235}>
              <Action label="Start your assessment" href="/detail/assessment" />
              <Action label="Explore by age" mode="plain" onPress={() => go('age')} />
            </MotionPanel>
          </View>
          <MotionPanel style={[s.heroArt, wide && s.flex, { minHeight: wide ? 590 : heroSize * 0.85 }]} enter enabled={motion && !seen.ecosystem} delay={140}>
            <HeroField enabled={motion && !!visible.top}>
              <Image source={require('../../assets/living-intelligence.jpg')} style={s.heroImage} resizeMode="cover"
                accessible accessibilityLabel="Dark bronze sculpture in profile illuminated by golden neural filaments" />
            </HeroField>
            <View style={s.artCaption}>
              <Label light>The living intelligence</Label>
              {!reducedMotion && <Pressable accessibilityRole="button" accessibilityLabel={paused ? 'Resume motion' : 'Pause motion'}
                aria-pressed={paused} onPress={() => setPaused(!paused)} style={s.motionToggle}>
                <Text style={s.motionText}>{paused ? 'Resume motion' : 'Pause motion'}</Text>
              </Pressable>}
            </View>
          </MotionPanel>
        </View>
        <View style={s.trust}>
          {['Built by the Aaruchudar team', 'Age-appropriate by design', 'Not a diagnostic tool', 'Science-informed'].map(item => <Text key={item} style={s.trustText}>{item}</Text>)}
        </View>
      </>)}

      {band('ecosystem', <View style={[s.split, wide && s.row]}>
        <View style={s.flex}><Label>The ecosystem</Label><Heading size={titleSize}>Human potential is not defined by one number.</Heading></View>
        <Copy style={[s.flex, { fontSize: 18, lineHeight: 29 }]}>How you focus, remember, reason, decide and adapt is different from how anyone else does. RiAura brings assessment, brain engagement, wearable insight and physical-cognitive experiences into one connected journey, so understanding yourself becomes continuous.</Copy>
      </View>, s.sage)}

      {band('products', <View style={s.stack}>
        <Label>The RiAura ecosystem</Label>
        <Heading size={titleSize}>Four products. One journey.</Heading>
        <View style={s.options}>
          {products.map((item, i) => <Pressable key={item.name} accessibilityRole="button" aria-pressed={i === product} accessibilityState={Platform.OS === 'web' ? undefined : { selected: i === product }}
            onPress={() => setProduct(i)} style={[s.option, i === product && s.active]}>
            <Text style={[s.optionText, i === product && s.activeText]}>{item.name}</Text>
          </Pressable>)}
        </View>
        <View style={[s.product, medium && s.row]}>
          <View accessible={false} style={[s.productArt, medium && s.flex]} aria-hidden pointerEvents="none">
            <MotionPanel enabled={motion} trigger={product} style={s.diagramFill}>
              <ProductDiagram index={product} enabled={motion && !!visible.products} />
            </MotionPanel>
          </View>
          <MotionPanel enabled={motion} trigger={product} style={[s.panelContent, s.flex]}>
            <Label light>{selected.name} · {selected.status}</Label>
            <Heading size={medium ? 61 : 48} light>{selected.verb}.</Heading>
            <Copy light>{selected.description}</Copy>
            <Action label={selected.name === 'Assessment' ? 'See Assessment details' : 'Explore RiAura ' + selected.name} href={`/detail/${selected.detail}`} mode="light" />
          </MotionPanel>
        </View>
      </View>)}

      {band('age', <View style={s.stack}>
        <Label light>Explore by age</Label>
        <Heading size={titleSize} light>Start with who you are.</Heading>
        <Copy light>Eight life stages, one ecosystem. Choose a stage to see what applies.</Copy>
        <View style={s.options}>
          {stages.map(([range, name], i) => <Pressable key={range} accessibilityRole="button" accessibilityLabel={`${name}, ages ${range}`} aria-pressed={i === stage} accessibilityState={Platform.OS === 'web' ? undefined : { selected: i === stage }}
            onPress={() => setStage(i)} style={[s.option, s.darkOption, i === stage && s.ageActive]}>
            <Text style={[s.optionText, i === stage ? s.darkText : s.lightText]}>{range}</Text>
          </Pressable>)}
        </View>
        <AgeProgress stage={stage} motion={motion} />
        <MotionPanel style={s.agePanel} enabled={motion} trigger={stage}>
          <Label>{stageName} · {age}</Label>
          <Heading size={medium ? 42 : 32}>{stageTitle}</Heading>
          <Copy>{stageCopy}</Copy>
          <Action label="View all life stages" href="/detail/age" mode="plain" />
        </MotionPanel>
      </View>, s.dark)}

      <View style={s.band}><View style={[s.wrap, s.stack, { paddingHorizontal: gutter }]}>
        <Label>The journey</Label><Heading size={titleSize}>How it works.</Heading>
        <View style={[s.cards, wide && s.row]}>{journey.map(([title, body], i) => <View key={title} style={[s.journeyItem, s.flex]}>
          <Label>{String(i + 1).padStart(2, '0')}</Label><Heading size={28}>{title}</Heading><Copy>{body}</Copy>
        </View>)}</View>
      </View></View>

      {band('learn', <View style={s.stack}>
        <Label>Learn</Label><Heading size={titleSize}>Grounded in science.</Heading>
        <View style={[s.cards, medium && s.row]}>{science.map(([title, body]) => <View key={title} style={[s.card, s.flex]}>
          <Heading size={30}>{title}</Heading><Copy>{body}</Copy>
        </View>)}</View>
        <Atlas motion={motion} visible={!!visible.learn} row={medium} />
        <Neuroplasticity motion={motion} visible={!!visible.learn} row={medium} />
        <View style={s.actions}><Action label="Read our research standards" href="/detail/research" /><Action label="Explore brain health" href="/detail/learn" mode="plain" /></View>
      </View>, s.sage)}

      {band('audiences', <View style={s.stack}>
        <Label>For you</Label><Heading size={titleSize}>Who we work with.</Heading>
        <View style={[s.cards, medium && s.row]}>{audiences.map(([title, body, id]) => <View key={id} style={[s.card, s.flex]}>
          <Heading size={31}>{title}</Heading><Copy>{body}</Copy><Action label={`For ${title.toLowerCase()}`} href={`/detail/${id}`} mode="plain" />
        </View>)}</View>
      </View>)}

      {band('events', <View style={[s.split, wide && s.row]}>
        <View style={s.flex}><Label>Events</Label><Heading size={titleSize}>Ideas that inspire growth.</Heading></View>
        <View style={[s.flex, s.stack]}><Copy>Seminars, webinars and workshops for curious minds, educators, researchers and communities. New dates will appear here when confirmed.</Copy><Action label="Explore RiAura events" href="/detail/events" mode="plain" /></View>
      </View>, s.sage)}

      {band('about', <View style={s.stack}>
        <Label light>About RiAura</Label><Heading size={titleSize} light>Beyond a single score.</Heading>
        <Copy light style={{ maxWidth: 630 }}>Developed within Aaruchudar’s Integrated Human Intelligence Ecosystem, RiAura brings cognitive assessment, brain activities, wearable technology and physical-cognitive experiences into one approach to human development.</Copy>
        <View style={s.actions}><Action label="Meet RiAura" href="/detail/about" mode="light" /><Action label="See the roadmap" href="/detail/roadmap" mode="light" /></View>
      </View>, s.dark)}

      <View style={s.band}><View style={[s.wrap, s.stack, { paddingHorizontal: gutter }]}>
        <Heading size={titleSize} style={{ maxWidth: 950 }}>Understanding where you are is where growth begins.</Heading>
        <View style={s.actions}><Action label="Start your assessment" href="/detail/assessment" /><Action label="Talk to our team" href="/detail/contact" mode="plain" /></View>
      </View></View>
      <View style={[s.band, s.footer]}><View style={[s.wrap, s.stack, { paddingHorizontal: gutter }]}>
        <Text style={s.wordmark}>RiAura</Text>
        <Copy>Beyond Awakening. Rejuvenating an aura around you.</Copy>
        <View style={s.navigation}>{navButtons}</View>
        <View style={s.actions}><Action label="FAQ" href="/detail/faq" mode="plain" /><Action label="Contact" href="/detail/contact" mode="plain" /><Action label="My RiAura" href="/detail/my-riaura" mode="plain" /></View>
        <Copy style={{ fontSize: 14 }}>RiAura supports awareness and engagement. It is not a medical diagnosis, psychological evaluation or professional healthcare service.</Copy>
      </View></View>
    </ScrollView>
  </SafeAreaView>;
}

function AgeProgress({ stage, motion }: { stage: number; motion: boolean }) {
  const [progress] = useState(() => new Animated.Value(stage / 7));
  useEffect(() => {
    if (!motion) { progress.setValue(stage / 7); return; }
    const timing = Animated.timing(progress, { toValue: stage / 7, duration: 430, useNativeDriver: Platform.OS !== 'web', isInteraction: false });
    timing.start();
    return () => timing.stop();
  }, [motion, progress, stage]);
  return <View aria-hidden pointerEvents="none" style={s.ageTrack}>
    <Animated.View style={[s.progressLine, { transform: [{ scaleX: progress }] }]} />
  </View>;
}

const s = StyleSheet.create({
  safe: { backgroundColor: c.paper, flex: 1 },
  wrap: { width: '100%', maxWidth: 1560, alignSelf: 'center' },
  header: { minHeight: 76, borderBottomColor: c.line, borderBottomWidth: 1, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', gap: 10 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48 },
  wordmark: { fontFamily: serif, fontSize: 32, color: c.ink, letterSpacing: -1.5 },
  logo: { borderWidth: 1, borderColor: c.forest, borderRadius: 30, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  logoInner: { borderWidth: 1, borderColor: c.forest, borderRadius: 30, width: 17, height: 22, transform: [{ rotate: '36deg' }] },
  navigation: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  navItem: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 },
  navText: { color: c.forest, fontSize: 13, fontWeight: '600' },
  menu: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.line },
  hero: { gap: 32, alignItems: 'stretch', paddingVertical: 24 },
  heroCopy: { minWidth: 0, gap: 18, justifyContent: 'center', paddingVertical: 22 },
  heroTitle: { letterSpacing: -3.4 },
  heroItalic: { fontStyle: 'italic', color: c.forest },
  heroLead: { fontSize: 19, lineHeight: 29, maxWidth: 385 },
  heroArt: { width: Platform.OS === 'web' ? undefined : 'auto', backgroundColor: c.night, overflow: 'hidden', borderRadius: 6, justifyContent: 'flex-end' },
  heroImage: { ...StyleSheet.absoluteFill, width: "100%", height: "100%" },
  artCaption: { paddingHorizontal: 20, paddingVertical: 12, minHeight: 68, backgroundColor: '#102019E6', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  motionToggle: { justifyContent: 'center', minHeight: 44, paddingHorizontal: 9, borderColor: '#A59576', borderWidth: 1, borderRadius: 4 },
  motionText: { color: c.paper, fontSize: 11, fontWeight: '700' },
  progressTrack: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, zIndex: 5 },
  progressLine: { height: '100%', width: '100%', backgroundColor: c.gold, transformOrigin: 'left center' },
  ageTrack: { height: 2, backgroundColor: '#53695E', marginTop: 2 },
  diagramFill: { ...StyleSheet.absoluteFill },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 5 },
  trust: { borderTopColor: c.line, borderTopWidth: 1, flexDirection: 'row', flexWrap: 'wrap', columnGap: 28, rowGap: 9, paddingVertical: 19 },
  trustText: { color: c.forest, fontSize: 12, fontWeight: '600' },
  band: { width: '100%' },
  stack: { paddingVertical: 57, gap: 16 },
  split: { paddingVertical: 64, gap: 28, alignItems: 'stretch' },
  flex: { flex: 1, minWidth: 0 },
  row: { flexDirection: 'row' },
  sage: { backgroundColor: c.sage },
  dark: { backgroundColor: c.night },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  option: { minHeight: 46, borderColor: '#A6B8AC', borderWidth: 1, borderRadius: 4, paddingHorizontal: 14, paddingVertical: 9, justifyContent: 'center' },
  optionText: { color: c.forest, fontSize: 13, fontWeight: '700' },
  active: { backgroundColor: c.forest, borderColor: c.forest },
  activeText: { color: '#FFF' },
  product: { backgroundColor: c.night, overflow: 'hidden', borderRadius: 6 },
  productArt: { minHeight: 275, backgroundColor: '#1C352D' },
  panelContent: { padding: 28, gap: 14 },
  darkOption: { borderColor: '#81968B' },
  lightText: { color: '#E6EDE4' },
  darkText: { color: c.ink },
  ageActive: { backgroundColor: c.gold, borderColor: c.gold },
  agePanel: { padding: 22, borderRadius: 6, backgroundColor: c.sage, gap: 9, marginTop: 6 },
  cards: { gap: 14, marginTop: 9 },
  card: { padding: 22, borderColor: '#B7C6B7', borderWidth: 1, borderRadius: 6, gap: 10 },
  journeyItem: { borderTopColor: '#AABAAB', borderTopWidth: 1, paddingVertical: 13, gap: 7 },
  footer: { backgroundColor: '#E8ECE2' },
});
