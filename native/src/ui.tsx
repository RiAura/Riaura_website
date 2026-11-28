import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, type StyleProp, type TextStyle } from 'react-native';

export const palette = {
  paper: '#FDFDFB', ink: '#0E1418', forest: '#26363A', sage: '#E8F6E1',
  gold: '#D6B06A', night: '#0E1418', muted: '#4C555B', line: '#D5DADC',
};
export const sans = Platform.select({ web: 'Helvetica Neue, Arial, sans-serif', ios: 'Helvetica Neue', default: 'sans-serif' });

export function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <Text style={[styles.label, light && styles.gold]}>{children}</Text>;
}

export function Heading({ children, size = 48, light = false, style }: {
  children: ReactNode; size?: number; light?: boolean; style?: StyleProp<TextStyle>;
}) {
  return <Text accessibilityRole="header" style={[styles.heading, { fontSize: size }, light && styles.paper, style]}>{children}</Text>;
}

export function Copy({ children, light = false, style }: { children: ReactNode; light?: boolean; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.copy, light && styles.soft, style]}>{children}</Text>;
}

type ActionProps = {
  label: string; href?: Href; onPress?: () => void; mode?: 'solid' | 'plain' | 'light';
  expanded?: boolean;
};

export function Action({ label, href, onPress, mode = 'solid', expanded }: ActionProps) {
  const buttonStyle = [styles.button, mode === 'plain' && styles.plain, mode === 'light' && styles.light];
  const pressable = <Pressable accessibilityRole={href ? 'link' : 'button'} accessibilityLabel={label}
    aria-expanded={expanded}
    accessibilityState={expanded === undefined ? undefined : { expanded }} onPress={onPress}
    style={href ? StyleSheet.flatten(buttonStyle) : ({ pressed }) => [...buttonStyle, pressed && styles.pressed]}>
    <Text style={[styles.buttonText, mode !== 'solid' && styles.ink]}>{label}</Text>
    <Text accessible={false} style={[styles.arrow, mode !== 'solid' && styles.ink]}>{expanded === undefined ? '↗' : expanded ? '−' : '+'}</Text>
  </Pressable>;
  return href ? <Link href={href} asChild>{pressable}</Link> : pressable;
}

const styles = StyleSheet.create({
  label: { color: palette.forest, fontSize: 11, fontWeight: '700', letterSpacing: 2.1, lineHeight: 19, textTransform: 'uppercase' },
  gold: { color: palette.gold },
  heading: { color: palette.ink, fontFamily: sans, fontWeight: '600', letterSpacing: -1.6 },
  paper: { color: palette.paper },
  copy: { color: palette.muted, fontSize: 16, lineHeight: 25 },
  soft: { color: '#D5DFD4' },
  button: { minHeight: 48, backgroundColor: palette.forest, borderRadius: 4, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', gap: 13, justifyContent: 'space-between', alignItems: 'center', alignSelf: 'flex-start' },
  buttonText: { color: '#FFF', fontSize: 13, fontWeight: '700', flexShrink: 1 },
  arrow: { color: '#FFF', fontSize: 17 },
  plain: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#ABB9A9' },
  light: { backgroundColor: palette.sage },
  ink: { color: palette.ink },
  pressed: { opacity: 0.73 },
});
