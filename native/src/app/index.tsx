import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Head } from 'expo-router/head';
import type { Metadata } from 'expo-router/server';
import { Animated, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, type ViewStyle, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { audiences, journey, products, science, stages } from '../content';
import { Action, Copy, Heading, Label, palette as c, sans } from '../ui';
import { MotionPanel, useReducedMotion } from '../motion';
import { ProductVisual } from '../product-visual';
import { Neuroplasticity } from '../neuro';
import { Atlas } from '../atlas';
import details from '../details.json';
import '../landing-effects';
import { HeroFigure } from '../hero-figure';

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
  const titleFont = wide ? Math.min(140, width * 0.079) : medium ? 96 : width * 0.167;

  return <SafeAreaView nativeID={motion ? 'riaura-motion' : 'riaura-still'} style={s.safe} edges={['top', 'left', 'right', 'bottom']}>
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
          {width >= 1450 && wide ? <View style={[s.navigation, s.navPill]}>{navButtons}</View> : <View><Action label={menu ? 'Close menu' : 'Menu'} mode="plain" expanded={menu} onPress={() => setMenu(!menu)} /></View>}
          {wide && <View><Action label="Start your assessment" href="/detail/assessment" /></View>}
        </View>
        {menu && !(width >= 1450 && wide) && <MotionPanel enter enabled={motion} style={s.menu}>{navButtons}</MotionPanel>}
        <View style={[s.hero, wide && s.heroDesktop]}>
          <MotionPanel style={s.subtitleRow} enter enabled={motion} delay={60}>
            <View style={s.rule} /><Text style={s.subtitle}>Integrated human intelligence ecosystem</Text>
          </MotionPanel>
          <MotionPanel style={wide && s.heroTitleDesktop} enter enabled={motion} delay={100}>
            <Heading size={titleFont} style={[s.heroTitle,{lineHeight: titleFont*1.01}]}><Text>Beyond</Text>{'\n'}<Text style={s.emphasis}>Awakening</Text></Heading>
          </MotionPanel>
          <MotionPanel style={[s.heroArt, wide && s.heroArtDesktop, medium && !wide && s.heroArtTablet]}
            enter enabled={motion} delay={320}>
            <HeroFigure motion={motion && !!visible.top} />
          </MotionPanel>
          <MotionPanel style={[s.heroCopy, wide && s.heroCopyDesktop]} enter enabled={motion} delay={260}>
            <Copy style={s.heroLead}>Understand your mind, engage it, and keep growing at every stage of life.</Copy>
            <View style={s.actions}>
              <Action label="Start your assessment" href="/detail/assessment" />
              <Action label="Explore by age" mode="plain" onPress={() => go('age')} />
            </View>
          </MotionPanel>
          {medium && <Text style={[s.mantra, wide && s.mantraDesktop]}>Understand · Engage · Grow</Text>}
          <MotionPanel style={[s.fact, wide && s.factDesktop]} enter enabled={motion} delay={420}>
            <Text style={s.factNumber}>8</Text>
            <Copy style={s.factBody}>Life stages in one ecosystem, from age 3 to 60+</Copy>
            <Text style={s.factCredit}>Built by the Aaruchudar team</Text>
          </MotionPanel>
          <View style={s.heroTools}>
            <Pressable accessibilityRole="button" onPress={() => go('ecosystem')} style={s.motionToggle}>
              <Text style={s.motionText}>Scroll to explore ↓</Text>
            </Pressable>
            {!reducedMotion && <Pressable accessibilityRole="button" onPress={() => setPaused(!paused)} style={s.motionToggle}>
              <Text style={s.motionText}>{paused ? 'Resume motion' : 'Pause motion'}</Text>
            </Pressable>}
          </View>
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
        <View testID="product-showcase" style={[s.product, medium && s.row]}>
          <View accessible={false} style={[s.productArt, medium && s.flex]} aria-hidden pointerEvents="none">
            <MotionPanel enabled={motion} trigger={product} style={s.diagramFill}>
              <ProductVisual index={product} animate={motion && !!visible.products} />
            </MotionPanel>
          </View>
          <MotionPanel enabled={motion} trigger={product} style={[s.panelContent, s.flex]}>
            <Label light>{selected.name} · {selected.status}</Label>
            <Heading size={medium ? 61 : 48} light>{selected.verb}.</Heading>
            <Copy light>{selected.description}</Copy>
            <Text style={s.conceptCaption}>Illustrative concept</Text>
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
        <Label light>Learn</Label><Heading light size={titleSize}>Grounded in science.</Heading>
        <View style={[s.cards, medium && s.row]}>{science.map(([title, body], i) => <MotionPanel key={title} enter enabled={motion && !!seen.learn} delay={120+i*125} style={[s.scienceItem, s.flex]}>
          <Heading light size={30}>{title}</Heading><Copy light>{body}</Copy>
        </MotionPanel>)}</View>
        <Atlas motion={motion} visible={!!visible.learn} row={medium} />
        <Neuroplasticity motion={motion} visible={!!visible.learn} row={medium} />
        <View style={s.actions}><Action label="Read our research standards" href="/detail/research" mode="light" /><Action label="Explore brain health" href="/detail/learn" mode="light" /></View>
      </View>, s.dark)}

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

      <View style={[s.band, s.sage]}><View style={[s.wrap, s.stack, { paddingHorizontal: gutter }]}>
        <Label>Explore RiAura</Label><Heading size={titleSize}>The complete guide.</Heading>
        <View style={s.guide}>{Object.entries(details).map(([slug, entry]) =>
          <View key={slug} style={s.guideItem}><Action label={entry.title} href={`/detail/${slug}`} mode="plain" /></View>
        )}</View>
      </View></View>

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
  header: { minHeight: 76, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', gap: 10 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48 },
  wordmark: { fontFamily: sans, fontSize: 24, color: c.ink, fontWeight: '700', letterSpacing: -0.7 },
  logo: { borderWidth: 1, borderColor: c.forest, borderRadius: 30, width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  logoInner: { borderWidth: 1, borderColor: c.forest, borderRadius: 30, width: 17, height: 22, transform: [{ rotate: '36deg' }] },
  navigation: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  navPill: { borderRadius: 36, backgroundColor: '#F1F1F2', paddingHorizontal: 13, paddingVertical: 2 },
  navItem: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 },
  navText: { color: c.forest, fontSize: 13, fontWeight: '600' },
  menu: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.line },
  hero: { gap: 14, paddingTop: 39, paddingBottom: 21, overflow: 'hidden' },
  heroDesktop: { minHeight: 675, paddingTop: 104, justifyContent: 'flex-start' },
  heroTitleDesktop: { width: '51%' },
  heroTitle: { fontFamily: sans, fontWeight: '500', letterSpacing: -3.8 },
  emphasis: {fontFamily: Platform.OS==='ios'?'Georgia': 'serif',fontStyle:'italic',fontWeight:'400',color:'#405648'},
  mantra:{fontSize:12,color:c.forest,letterSpacing:1.1},
  mantraDesktop:{position:'absolute',right:0,bottom:30},
  subtitleRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 5 },
  subtitle: { fontSize: 10, fontWeight:'700', textTransform:'uppercase', letterSpacing:1.6, color: '#41484D', flexShrink:1 },
  rule: { height: 2, width: 36, backgroundColor: '#99773D' },
  heroArt: { width: '100%', alignSelf: 'center', height: 350, overflow: 'hidden' },
  heroArtTablet: { height: 420 },
  heroArtDesktop: { position: 'absolute', top: 26, right: 0, height: 570, width: '48%' },
  heroCopy: { gap: 12, backgroundColor: '#FDFDFB' },
  heroCopyDesktop: { marginTop: 12, width: '45%', backgroundColor: 'transparent' },
  heroLead: { fontSize: 20, lineHeight: 28, color: '#20292D' },
  fact: { borderRadius: 4, borderTopWidth: 2, borderTopColor: '#A18B59', backgroundColor: c.sage, padding: 20, gap: 5, marginTop: 8 },
  factDesktop: { position:'absolute',bottom:85,right:18,width:185,backgroundColor:'#E9E6D9',padding:13 },
  factNumber: { fontFamily: sans, fontSize: 51, fontWeight: '300', lineHeight: 56, color: c.ink },
  factBody: { color: '#283B2D' },
  factCredit: { fontSize: 12, fontWeight: '700', color: c.ink, borderTopColor: '#B8D0B0', borderTopWidth: 1, marginTop: 7, paddingTop: 9 },
  heroTools: { flexDirection: 'row', flexWrap: 'wrap', gap: 15, marginTop: 'auto', alignSelf: 'flex-start' },
  motionToggle: { justifyContent: 'center', minHeight: 44, paddingHorizontal: 2 },
  motionText: { color: '#515B60', fontSize: 12, fontWeight: '600' },
  guide: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  guideItem: { maxWidth: '100%' },
  progressTrack: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, zIndex: 5 },
  progressLine: { height: '100%', width: '100%', backgroundColor: c.gold, transformOrigin: 'left center' },
  ageTrack: { height: 2, backgroundColor: '#53695E', marginTop: 2 },
  diagramFill: { ...StyleSheet.absoluteFill },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 5 },
  trust: { borderTopColor: c.line, borderTopWidth: 1, flexDirection: 'row', flexWrap: 'wrap', columnGap: 28, rowGap: 9, paddingVertical: 19 },
  trustText: { color: c.forest, fontSize: 12, fontWeight: '600' },
  band: { width: '100%' },
  stack: { paddingVertical: 88, gap: 24 },
  split: { paddingVertical: 88, gap: 28, alignItems: 'stretch' },
  flex: { flex: 1, minWidth: 0 },
  row: { flexDirection: 'row' },
  sage: { backgroundColor: '#F1F1F2' },
  dark: { backgroundColor: c.night },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  option: { minHeight: 46, borderColor: '#A6B8AC', borderWidth: 1, borderRadius: 4, paddingHorizontal: 14, paddingVertical: 9, justifyContent: 'center' },
  optionText: { color: c.forest, fontSize: 13, fontWeight: '700' },
  active: { backgroundColor: c.forest, borderColor: c.forest },
  activeText: { color: '#FFF' },
  product: { backgroundColor: c.night, overflow: 'hidden', borderRadius: 14 },
  productArt: { minHeight: 360, backgroundColor: '#19242C' },
  panelContent: { padding: 34, gap: 20, justifyContent: 'center' },
  conceptCaption: { color: '#B8C9BE', fontSize: 11, letterSpacing: 0.65 },
  darkOption: { borderColor: '#81968B' },
  lightText: { color: '#E6EDE4' },
  darkText: { color: c.ink },
  ageActive: { backgroundColor: c.gold, borderColor: c.gold },
  agePanel: { padding: 22, borderRadius: 6, backgroundColor: c.sage, gap: 9, marginTop: 6 },
  cards: { gap: 14, marginTop: 9 },
  scienceItem:{borderTopWidth:1,borderTopColor:'#9D926D',paddingVertical:18,paddingRight:16,gap:12},
  card: { padding: 22, borderColor: '#B7C6B7', borderWidth: 1, borderRadius: 6, gap: 10 },
  journeyItem: { borderTopColor: '#AABAAB', borderTopWidth: 1, paddingVertical: 13, gap: 7 },
  footer: { backgroundColor: '#E8ECE2' },
});
