import { useId, type CSSProperties } from 'react';
const artwork = import.meta.glob<string>('../../assets/detail/*.webp', { eager: true, query: '?url', import: 'default' });

type EditorialSection =
  | { title: string; from: number; through: number; kind: 'table' | 'notes' | 'disclosure'; intro?: number }
  | { title: string; index: number; kind: 'topics' | 'steps'; credit?: string };

type EditorialPage = {
  label: string;
  color: string;
  intro?: number;
  summary?: string;
  focalPoint?: string;
  sections: EditorialSection[];
};

const pages: Record<string, EditorialPage> = {
  about: {
    label: 'The RiAura ecosystem', color: '#8c623a', intro: 0,
    sections: [
      { title: 'Vision, mission and purpose', kind: 'notes', from: 1, through: 4 },
      { title: 'Our five principles', kind: 'table', from: 6, through: 11 },
      { title: 'Our six-dimension framework', kind: 'table', intro: 12, from: 13, through: 19 },
    ],
  },
  roadmap: {
    label: 'Looking ahead', color: '#426a60', intro: 5,
    sections: [
      { title: 'Development phases', kind: 'table', intro: 4, from: 0, through: 3 },
    ],
  },
  assessment: {
    label: 'Understand', color: '#8c563b', intro: 0,
    sections: [
      { title: 'What we explore', kind: 'table', from: 1, through: 5 },
      { title: 'Your assessment journey', kind: 'steps', index: 7 },
      { title: 'Results and future dimensions', kind: 'notes', from: 6, through: 6, intro: 8 },
      { title: 'How to read your results', kind: 'disclosure', from: 10, through: 12 },
    ],
  },
  labs: {
    label: 'Engage', color: '#5c6950', intro: 0,
    sections: [
      { title: 'Activity library', kind: 'table', intro: 1, from: 2, through: 9 },
      { title: 'Built for the long run', kind: 'table', intro: 10, from: 12, through: 18 },
      { title: 'How to interpret progress', kind: 'notes', from: 19, through: 19 },
    ],
  },
  lens: {
    label: 'Observe', color: '#535b79', intro: 0,
    sections: [
      { title: 'What the concept explores', kind: 'table', from: 1, through: 6 },
      { title: 'Planned experience and measurement limits', kind: 'notes', from: 7, through: 8 },
    ],
  },
  learn: {
    label: 'Neuroscience and everyday life', color: '#406979', intro: 0,
    sections: [
      { title: 'Article library', kind: 'topics', index: 2, credit: 'In collaboration with Jyotsna Pandey.' },
      { title: 'Brain, body and lifestyle', kind: 'table', intro: 1, from: 4, through: 8 },
      { title: 'Research-informed reference points', kind: 'table', intro: 10, from: 11, through: 15 },
    ],
  },
  gym: {
    label: 'Integrate', color: '#805a37', intro: 0, focalPoint: '50% 40%',
    sections: [
      { title: 'Inside a RiAura Gym session', kind: 'table', from: 1, through: 6 },
      { title: 'From orientation to reflection', kind: 'steps', index: 7 },
      { title: 'Why movement matters', kind: 'notes', from: 8, through: 8 },
    ],
  },
  age: {
    label: 'Lifelong development', color: '#755637', intro: 0,
    sections: [
      { title: 'Find your life stage', kind: 'table', from: 1, through: 9 },
      { title: 'The journey begins before birth', kind: 'notes', from: 11, through: 11 },
    ],
  },
  families: {
    label: 'For parents and caregivers', color: '#855742', intro: 0, focalPoint: '50% 41%',
    sections: [
      { title: 'Ways for families to get involved', kind: 'notes', from: 1, through: 5 },
      { title: 'Where to get additional support', kind: 'notes', from: 6, through: 6 },
    ],
  },
  schools: {
    label: 'For educators', color: '#526740', intro: 0,
    sections: [
      { title: 'Programmes we could build together', kind: 'table', from: 1, through: 8 },
      { title: 'How a pilot works', kind: 'steps', index: 9 },
    ],
  },
  workplaces: {
    label: 'For organisations', color: '#585a79', intro: 0,
    sections: [{ title: 'Programme formats for teams', kind: 'table', from: 1, through: 7 }],
  },
  research: {
    label: 'Research and evaluation', color: '#3d6472', intro: 0,
    sections: [
      { title: 'Our research standards', kind: 'notes', from: 2, through: 2 },
      { title: 'Areas of research', kind: 'topics', index: 3 },
    ],
  },
  events: { label: 'Seminars, webinars and workshops', color: '#81613d', intro: 0, sections: [] },
  faq: { label: 'Common questions', color: '#6c604b', summary: 'Find answers about RiAura’s experiences, age pathways and availability.', sections: [] },
  'my-riaura': {
    label: 'Future vision · In development', color: '#405e5f',
    summary: 'My RiAura is the planned place to connect what you learn about yourself with what you choose to explore next. Start with experiences suited to your stage of life, find activities you want to return to and see how your participation changes over time.',
    sections: [],
  },
  contact: { label: 'Contact', color: '#58654a', summary: 'Whether you are a parent, a school, an organisation or a researcher, we would like to hear from you.', sections: [] },
  passport: { label: 'Illustrative example', color: '#665b41', summary: 'See how a Cognitive Passport describes performance on selected tasks at a point in time. This example contains no participant data.', sections: [] },
};

export function getEditorial(slug: string) {
  return Object.prototype.hasOwnProperty.call(pages, slug) ? pages[slug] : undefined;
}

export function EditorialHero({ page, slug, title, blocks }: { page: EditorialPage; slug: string; title: string; blocks: string[] }) {
  const image = artwork[`../../assets/detail/${slug}.webp`];
  const intro = page.intro === undefined ? page.summary : blocks[page.intro];
  return <header className="editorial-hero" data-page={slug} style={{ '--detail-accent': page.color, '--detail-focal-point': page.focalPoint } as CSSProperties}>
    <div className="editorial-hero-copy">
      <span className="editorial-kicker">{page.label}</span>
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </div>
    <div className="editorial-image" aria-hidden="true">{image && <img src={image} alt="" fetchPriority="high" decoding="async"/>}</div>
  </header>;
}

function cells(row: string) {
  return row.split(/\s+·\s+/);
}

export function EditorialBody({ page, blocks }: { page: EditorialPage; blocks: string[] }) {
  const id = useId();
  return <div className="editorial-body">
    {page.sections.map((section, index) => {
      if ('index' in section) {
        const content = blocks[section.index].replace(/^[^:]+:\s*/, '');
        if (section.kind === 'steps') return <section key={section.title} className="editorial-section">
          <h2>{section.title}</h2>
          <ol className="editorial-steps">{content.split(/\s*→\s*/).map(step => <li key={step}>{step.replace(/\.$/, '')}</li>)}</ol>
        </section>;
        return <section key={section.title} className="editorial-section">
          <h2>{section.title}</h2>{section.credit && <p>{section.credit}</p>}
          <ul className="editorial-topics">{cells(content).map(topic => <li key={topic}>{topic}</li>)}</ul>
        </section>;
      }
      const lines = blocks.slice(section.from, section.through + 1);
      if (section.kind === 'disclosure') return <details className="editorial-section editorial-disclosure" key={section.title}>
        <summary>{section.title}</summary>
        <div>{lines.map(line => <p key={line}>{line}</p>)}</div>
      </details>;
      const headingId = id + '-' + index;
      const headings = section.kind === 'table' ? cells(lines[0]) : [];
      return <section key={section.title} className="editorial-section">
        <h2 id={headingId}>{section.title}</h2>
        {section.intro !== undefined && <p>{blocks[section.intro]}</p>}
        {section.kind === 'table' ? <div className={headings.length > 2 ? 'editorial-table editorial-table-wide' : 'editorial-table'} tabIndex={0} role="region" aria-labelledby={headingId}>
          <table role="table" aria-labelledby={headingId}>
            <thead role="rowgroup"><tr role="row">{headings.map((heading, column) => <th id={headingId + '-column-' + column} key={heading} role="columnheader" scope="col">{heading}</th>)}</tr></thead>
            <tbody role="rowgroup">{lines.slice(1).map((line, row) => {
              const [heading, ...values] = cells(line);
              const rowId = headingId + '-row-' + row;
              return <tr role="row" key={line}><th role="rowheader" id={rowId} scope="row">{heading}</th>{values.map((value, column) =>
                <td role="cell" key={column} headers={`${rowId} ${headingId}-column-${column + 1}`}>
                  {headings.length > 2 && <span className="table-mobile-label" aria-hidden="true">{headings[column + 1]}</span>}
                  {value}
                </td>)}</tr>;
            })}</tbody>
          </table>
        </div> : <div className="editorial-notes">{lines.map(line => <p key={line}>{line}</p>)}</div>}
      </section>;
    })}
  </div>;
}
