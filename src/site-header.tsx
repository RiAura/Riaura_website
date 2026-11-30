import { useEffect, useId, useRef, useState } from 'react';
import { BrandMark } from './brand-mark';
import { appPathname, publicPath } from './paths';
import './site-header.css';

type Link = { label: string; href: string };
type NavItem = { label: string; short?: string; href?: string; links?: Link[] };

const items: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', links: [
    { label: 'RiAura', href: '/detail/about' },
    { label: 'Our Roadmap', href: '/detail/roadmap' },
  ] },
  { label: 'RiAura Resources', short: 'Resources', links: [
    { label: 'My RiAura — Future Vision', href: '/detail/my-riaura' },
    { label: 'RiAura Assessment', href: '/detail/assessment' },
    { label: 'RiAura Labs', href: '/detail/labs' },
    { label: 'RiAura View', href: '/detail/lens' },
    { label: 'RiAura Gym', href: '/detail/gym' },
  ] },
  { label: 'Explore', links: [
    { label: 'Learn', href: '/detail/learn' },
    { label: 'Explore by Age', href: '/detail/age' },
    { label: 'Science, Trust and Responsible Use', href: '/detail/research' },
  ] },
  { label: 'Events', href: '/detail/events' },
  { label: 'Who We Serve', links: [
    { label: 'Schools & Education', href: '/detail/schools' },
    { label: 'Workplaces & Organisations', href: '/detail/workplaces' },
    { label: 'Families', href: '/detail/families' },
  ] },
  { label: 'Contact Us', short: 'Contact', href: '/detail/contact' },
];

function opensOnHover(pointerType: string) {
  return pointerType === 'mouse' && window.matchMedia('(min-width: 761px) and (hover: hover)').matches;
}

export function SiteHeader({ pathname }: { pathname: string }) {
  const id = useId();
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const path = appPathname(pathname).replace(/\/$/, '') || '/';
  const current = path === '/dewednesdaymap' ? '/detail/roadmap' : path;

  useEffect(() => setOpen(null), [pathname]);

  useEffect(() => {
    if (open === null) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      if (nav.current?.contains(document.activeElement)) document.getElementById(`${id}-toggle-${open}`)?.focus();
      setOpen(null);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [id, open]);

  return <header className="site-header">
    <div className="site-header-inner">
      <BrandMark onHome={current === '/' ? () => window.scrollTo(0, 0) : undefined} />
      <nav ref={nav} aria-label="Main navigation" className="site-nav"
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}>
        <ul className="site-nav-list">
          {items.map(({ label, short, href, links }, index) => {
            const expanded = open === index;
            const active = current === href || links?.some(link => current === link.href);
            const name = short ? <><span className="site-nav-full">{label}</span><span className="site-nav-short" aria-hidden="true">{short}</span></> : label;
            const panelId = `${id}-panel-${index}`;
            return <li key={label} className="site-nav-item" data-active={active || undefined}
              onPointerEnter={links ? event => {
                if (opensOnHover(event.pointerType)) setOpen(index);
              } : undefined}
              onPointerLeave={links ? event => {
                if (!opensOnHover(event.pointerType)) return;
                if (document.getElementById(panelId)?.contains(document.activeElement) && document.activeElement?.matches(':focus-visible')) return;
                setOpen(current => current === index ? null : current);
              } : undefined}>
              <div className="site-nav-control">
                {href && <a className="site-nav-top" href={publicPath(href)} aria-label={short ? label : undefined}
                  aria-current={current === href ? 'page' : undefined}
                  onClick={event => {
                    setOpen(null);
                    if (href === '/' && current === '/' && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) window.scrollTo(0, 0);
                  }}>{name}</a>}
                {links && <button type="button" id={`${id}-toggle-${index}`} className="site-nav-top site-nav-toggle"
                  aria-label={label} aria-expanded={expanded} aria-controls={panelId}
                  onClick={() => setOpen(expanded ? null : index)}
                  onKeyDown={event => {
                    if (event.key !== 'ArrowDown' || !expanded) return;
                    event.preventDefault();
                    document.getElementById(panelId)?.querySelector('a')?.focus();
                  }}>
                  {name}<span className="site-nav-chevron" aria-hidden="true" />
                </button>}
              </div>
              {links && <ul className="site-nav-dropdown" id={panelId} hidden={!expanded}>
                {links.map(link => <li key={link.href}>
                  <a href={publicPath(link.href)} aria-current={current === link.href ? 'page' : undefined} onClick={() => setOpen(null)}>{link.label}</a>
                </li>)}
              </ul>}
            </li>;
          })}
        </ul>
      </nav>
    </div>
  </header>;
}
