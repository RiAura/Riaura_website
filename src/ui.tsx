import type { ReactNode } from 'react';
import { Button, Text, css, styles as defineStyles, type Style } from './layout';
import { publicPath } from './paths';

export const palette = {
  paper: '#FDFDFB', ink: '#0E1418', forest: '#26363A', sage: '#E8F6E1',
  gold: '#D6B06A', night: '#0E1418', muted: '#4C555B', line: '#D5DADC',
};
export const sans = 'Helvetica Neue, Arial, sans-serif';

export function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <Text style={[styles.label, light && styles.gold]}>{children}</Text>;
}

export function Heading({ children, size = 48, light = false, style, level = 2 }: {
  children: ReactNode; size?: number; light?: boolean; style?: Style; level?: number;
}) {
  return <Text role="heading" aria-level={level} style={[styles.heading, { fontSize: size }, light && styles.paper, style]}>{children}</Text>;
}

export function Copy({ children, light = false, style }: { children: ReactNode; light?: boolean; style?: Style }) {
  return <Text style={[styles.copy, light && styles.soft, style]}>{children}</Text>;
}

type ActionProps = {
  label: string; href?: string; onPress?: () => void; mode?: 'solid' | 'plain' | 'light';
  expanded?: boolean;
};

export function Action({ label, href, onPress, mode = 'solid', expanded }: ActionProps) {
  const buttonStyle = [styles.button, mode === 'plain' && styles.plain, mode === 'light' && styles.light];
  const contents = <>
    <Text style={[styles.buttonText, mode !== 'solid' && styles.ink]}>{label}</Text>
    <Text aria-hidden="true" style={[styles.arrow, mode !== 'solid' && styles.ink]}>{expanded === undefined ? '↗' : expanded ? '−' : '+'}</Text>
  </>;
  return href
    ? <a href={publicPath(href)} className="layout-box layout-link" style={css(buttonStyle)}>{contents}</a>
    : <Button onClick={onPress} aria-expanded={expanded} style={buttonStyle}>{contents}</Button>;
}

const styles = defineStyles({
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
