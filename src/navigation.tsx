import { useLayoutEffect, useRef, useState } from 'react';
import Landing from './app';
import Detail, { getDetail } from './app/detail/page';
import { appPathname } from './paths';

const historyKey = 'riauraNavigation';
const maxCachedPages = 6;

type Entry = {
  key: string;
  pathname: string;
  canGoBack: boolean;
};

function currentEntry() {
  return window.history.state?.[historyKey] as Entry | undefined;
}

function initialize() {
  const existing = currentEntry();
  if (existing?.pathname === window.location.pathname) return existing;
  const entry: Entry = {
    key: 'initial',
    pathname: window.location.pathname,
    canGoBack: !!document.referrer && window.history.length > 1,
  };
  window.history.replaceState({ ...window.history.state, [historyKey]: entry }, '');
  return entry;
}

function pageFor(pathname: string) {
  const path = appPathname(pathname).replace(/\/$/, '') || '/';
  return {
    home: path === '/',
    slug: path === '/dewednesdaymap' ? 'roadmap' : /^\/detail\/([a-z0-9-]+)$/.exec(path)?.[1] ?? '',
  };
}

function canNavigate(url: URL) {
  if (url.origin !== window.location.origin) return false;
  const path = appPathname(url.pathname);
  return path === '/' || /^\/(detail\/[a-z0-9-]+|dewednesdaymap)\/?$/.test(path);
}

export function SiteNavigation() {
  const [initial] = useState(initialize);
  const [route, setRoute] = useState({ entry: initial, pages: [initial], back: false });
  const active = useRef(initial);
  const positions = useRef(new Map<string, number>());
  const focusedLinks = useRef(new Map<string, HTMLElement>());
  const panel = useRef<HTMLDivElement>(null);
  const sequence = useRef(0);
  const direction = useRef(new Map([[initial.key, 0]]));

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const switchPage = (entry: Entry, back: boolean) => {
      positions.current.set(active.current.key, window.scrollY);
      if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
        focusedLinks.current.set(active.current.key, document.activeElement);
      }
      active.current = entry;
      setRoute(previous => ({
        entry,
        back,
        pages: [...previous.pages.filter(page => page.key !== entry.key), entry].slice(-maxCachedPages),
      }));
    };
    const followLink = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      const url = new URL(link.href);
      if (!canNavigate(url) || url.hash) return;
      event.preventDefault();
      if (url.href === window.location.href) return;
      const entry: Entry = { key: crypto.randomUUID?.() ?? String(Date.now()) + '-' + sequence.current, pathname: url.pathname, canGoBack: true };
      direction.current.set(entry.key, ++sequence.current);
      window.history.pushState({ [historyKey]: entry }, '', url);
      switchPage(entry, false);
    };
    const onPopState = () => {
      const entry = currentEntry();
      if (!entry || active.current.key === entry.key) return;
      const back = (direction.current.get(entry.key) ?? -1) < (direction.current.get(active.current.key) ?? 0);
      switchPage(entry, back);
    };
    document.addEventListener('click', followLink);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', followLink);
      window.removeEventListener('popstate', onPopState);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const { home, slug } = pageFor(route.entry.pathname);
    document.title = home ? 'RiAura — Beyond Awakening' : getDetail(slug).title + ' | RiAura';
    const restored = positions.current.get(route.entry.key);
    if (route.entry.key === initial.key && restored === undefined) return;
    window.scrollTo({ top: restored ?? 0, behavior: 'instant' });
    const previousFocus = focusedLinks.current.get(route.entry.key);
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    else panel.current?.focus({ preventScroll: true });
    for (const [key, element] of focusedLinks.current) {
      if (!element.isConnected) focusedLinks.current.delete(key);
    }
  }, [initial.key, route.entry]);

  return <>{route.pages.map(entry => {
    const { home, slug } = pageFor(entry.pathname);
    const isActive = entry.key === route.entry.key;
    return <div key={entry.key} ref={isActive ? panel : undefined} hidden={!isActive} tabIndex={-1}
      className={isActive && !home ? 'detail-route' : undefined} data-back={isActive && route.back}>
      {home ? <Landing active={isActive}/> : <Detail slug={slug} canGoBack={entry.canGoBack} onBack={() => window.history.back()}/>}
    </div>;
  })}</>;
}
