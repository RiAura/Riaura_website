import { useEffect, useState, type CSSProperties, type HTMLAttributes, type ButtonHTMLAttributes } from 'react';

type LayoutStyle = CSSProperties & {
  paddingHorizontal?: number;
  paddingVertical?: number;
  marginHorizontal?: number;
  marginVertical?: number;
};
export type Style = LayoutStyle | false | null | undefined | readonly Style[];

export function css(style: Style): CSSProperties {
  if (!style) return {};
  if (Array.isArray(style)) return Object.assign({}, ...style.map(css));
  const { paddingHorizontal, paddingVertical, marginHorizontal, marginVertical, ...rest } = style as LayoutStyle;
  return {
    ...(paddingHorizontal === undefined ? {} : { paddingLeft: paddingHorizontal, paddingRight: paddingHorizontal }),
    ...(paddingVertical === undefined ? {} : { paddingTop: paddingVertical, paddingBottom: paddingVertical }),
    ...(marginHorizontal === undefined ? {} : { marginLeft: marginHorizontal, marginRight: marginHorizontal }),
    ...(marginVertical === undefined ? {} : { marginTop: marginVertical, marginBottom: marginVertical }),
    ...(rest.borderWidth || rest.borderTopWidth || rest.borderBottomWidth ? { borderWidth: 0, borderStyle: 'solid' } : {}),
    ...rest,
  };
}

export const styles = <T extends Record<string, LayoutStyle>>(rules: T) => rules;

interface BlockProps extends Omit<HTMLAttributes<HTMLDivElement>, 'style'> {
  style?: Style;
  pointerEvents?: CSSProperties['pointerEvents'];
}

export function Box({ style, pointerEvents, className, ...props }: BlockProps) {
  return <div {...props} className={className ? 'layout-box ' + className : 'layout-box'} style={{ pointerEvents, ...css(style) }} />;
}

interface TextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'style'> {
  style?: Style;
  pointerEvents?: CSSProperties['pointerEvents'];
}

export function Text({ style, pointerEvents, ...props }: TextProps) {
  const textStyle = css(style);
  if (typeof textStyle.lineHeight === 'number') textStyle.lineHeight = `${textStyle.lineHeight}px`;
  return <span {...props} style={{ ...textStyle, pointerEvents }} />;
}

export function Button({ style, ...props }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> & {style?: Style}) {
  return <button type="button" {...props} className="layout-box layout-button" style={css(style)} />;
}

export function useViewport() {
  const [viewport, setViewport] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  useEffect(() => {
    const update = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return viewport;
}
