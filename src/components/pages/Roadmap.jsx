import { useState } from 'react';
import { RM_WHY, RM_PURPOSES, RM_WHAT, RM_MILESTONES, RM_LANES, RM_VIEWS, RM_PARTS, RM_EXAMPLE, RM_FIXED, RM_QUESTIONS, RM_STRATEGIC, RM_BALANCE, RM_COMMIT, RM_CLOSE, RM_SOURCES } from '../../content/roadmap.js';
import { AI, Section, Lead, GoTo } from '../ai/parts.jsx';

const MS = Object.fromEntries(RM_MILESTONES.map((m) => [m.key, m]));
const ITER = 15; // drie PI's van vijf iteraties

/** Symbool per soort mijlpaal. */
export function Mark({ type, size = 16, dim = false }) {
  const { shape, color } = MS[type];
  const s = size, h = s / 2;
  const el = shape === 'square' ? <rect x="1.5" y="1.5" width={s - 3} height={s - 3} rx="2" />
    : shape === 'circle' ? <circle cx={h} cy={h} r={h - 1.5} />
    : shape === 'triangle' ? <path d={`M${h} 1.5 L${s - 1.5} ${s - 1.5} L1.5 ${s - 1.5}Z`} />
    : <path d={`M${h} 1 L${s - 1} ${h} L${h} ${s - 1} L1 ${h}Z`} />;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} aria-hidden="true" style={{ flexShrink: 0, opacity: dim ? 0.25 : 1, transition: 'opacity .2s' }}>
      <g fill={color} stroke="#FFFFFF" strokeWidth="1.5">{el}</g>
    </svg>
  );
}

/** Plaat: een uitkomstgerichte roadmap met banen per ART-uitkomst. Klik op een soort mijlpaal om die uit te lichten. */
function RoadmapBoard() {
  const [hot, setHot] = useState(null);
  const x = (i) => `${(i / ITER) * 100}%`;
  return (
    <figure style={{ margin: 0, padding: 18, borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '150px minmax(0, 1fr)', rowGap: 6 }}>
        <span />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
          {['PI 1', 'PI 2', 'PI 3'].map((p, i) => (
            <span key={p} style={{ padding: '6px 0', borderRadius: 8, textAlign: 'center', fontSize: 13, fontWeight: 800, color: '#FFFFFF', background: [AI.purple, AI.soft, '#B9A6E3'][i] }}>{p}{i ? '' : ' · nu'}</span>
          ))}
        </div>
        {RM_LANES.map((lane, li) => (
          <div key={lane.title} style={{ display: 'contents' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 10px', borderRadius: '10px 0 0 10px', background: li === 3 ? '#EEF2F7' : AI.lilac, fontSize: 13, fontWeight: 700, color: AI.ink }}>{lane.title}</div>
            <div style={{ position: 'relative', height: 74, background: li === 3 ? '#F6F8FB' : '#FAF8FD', borderRadius: '0 10px 10px 0',
              backgroundImage: `repeating-linear-gradient(90deg, transparent 0 calc(${100 / 3}% - 1px), #DCD3F0 calc(${100 / 3}% - 1px) calc(${100 / 3}%))` }}>
              {lane.krs.map(([k, a, b]) => (
                <span key={k} style={{ position: 'absolute', left: `calc(${x(a)} + 3px)`, width: `calc(${x(b - a)} - 6px)`, bottom: 8, height: 18, borderRadius: 9, background: AI.lilacLine, border: `1px solid ${AI.soft}`, fontSize: 11, fontWeight: 700, color: AI.deep, display: 'flex', alignItems: 'center', paddingLeft: 8, boxSizing: 'border-box', opacity: hot ? 0.4 : 1, transition: 'opacity .2s' }}>{k}</span>
              ))}
              {lane.marks.map(([t, at, label]) => {
                const on = !hot || hot === t || (hot === 'release' && label.includes('release'));
                return (
                  <span key={label} title={`${MS[t].title}: ${label}`} style={{ position: 'absolute', left: x(at), top: 8, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, zIndex: on && hot ? 2 : 1 }}>
                    <Mark type={t} size={hot === t ? 22 : 18} dim={!on} />
                    <span style={{ fontSize: 10.5, fontWeight: 700, whiteSpace: 'nowrap', color: on ? AI.ink : '#B8BFCC', transition: 'color .2s' }}>{label}</span>
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: '#5A6478', marginRight: 4 }}>Mijlpalen</span>
        {RM_MILESTONES.map((m) => (
          <button key={m.key} onClick={() => setHot(hot === m.key ? null : m.key)} aria-pressed={hot === m.key}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 32, padding: '0 12px', borderRadius: 16, border: `1.5px solid ${hot === m.key ? m.color : '#D5DBE5'}`, background: hot === m.key ? m.color : '#FFFFFF', color: hot === m.key ? '#FFFFFF' : AI.ink, cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 700 }}>
            <Mark type={m.key} size={14} />{m.title}
          </button>
        ))}
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: AI.ink, marginLeft: 6 }}>
          <span style={{ width: 28, height: 12, borderRadius: 6, background: AI.lilacLine, border: `1px solid ${AI.soft}` }} />Key results van tussendoelen
        </span>
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>Voorbeeld van een uitkomstgerichte roadmap, vereenvoudigd. In de praktijk staan de echte namen van mijlpalen, releases en key results erin. Klik op een soort mijlpaal om die uit te lichten.</span>
        <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
      </figcaption>
    </figure>
  );
}

/** Pagina: Roadmap in AI-Native EDSN. */
export default function Roadmap({ view }) {
  if (!view.page.isRM) return null;
  const card = (t, d, c = AI.purple) => (
    <div key={t} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${c}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong>
      <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{d}</span>
    </div>
  );
  return (
    <>
      <Section id="waarom" title="Waarom een roadmap?">
        {RM_WHY.map((p) => <Lead key={p.slice(0, 20)}>{p}</Lead>)}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
          {RM_PURPOSES.map(([t, d], i) => card(t, d, i === 4 ? AI.teal : AI.purple))}
        </div>
      </Section>

      <Section id="uitkomstgericht" title="Wat is een uitkomstgerichte roadmap?">
        {RM_WHAT.map((p) => <Lead key={p.slice(0, 20)}>{p}</Lead>)}
      </Section>

      <Section id="opbouw" title="Zo is hij opgebouwd">
        <Lead>De roadmap bestaat uit horizontale banen: een per ART-uitkomst en een voor overige afspraken. Daarin komen drie onderdelen samen.</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
          {RM_PARTS.map(([t, d], i) => card(t, d, [AI.deep, AI.purple, AI.teal][i]))}
        </div>
        <RoadmapBoard />
        <Lead>{RM_VIEWS}</Lead>
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 14, lineHeight: 1.6, color: AI.deep }}>{RM_EXAMPLE}</span>
      </Section>

      <Section id="mijlpalen" title="Vier soorten mijlpalen">
        <Lead>{RM_FIXED}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
          {RM_MILESTONES.map((m) => (
            <div key={m.key} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${m.color}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Mark type={m.key} size={18} /><strong style={{ fontSize: 15, color: AI.ink }}>{m.title}</strong></span>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{m.text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="strategisch" title="De roadmap als strategisch instrument">
        <Lead>Als visualisatie van de strategie helpt de roadmap om afstand te nemen: brengen het plan en de stappen tot nu toe de ART samen dichter bij de productvisie? Een goede roadmap helpt deze vragen te beantwoorden:</Lead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {RM_QUESTIONS.map((q, i) => (
            <div key={q} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 12, border: '1.5px solid #E1E6EE', background: '#FFFFFF' }}>
              <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: AI.purple, color: '#FFFFFF', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{i + 1}</span>
              <span style={{ fontSize: 14, lineHeight: 1.5, color: AI.ink, fontWeight: 600 }}>{q}</span>
            </div>
          ))}
        </div>
        {RM_STRATEGIC.map((p) => <Lead key={p.slice(0, 20)}>{p}</Lead>)}
        <Lead>Als strategisch instrument werkt de roadmap alleen als rolling forecast, zodat de ART kan bijsturen op actuele prestaties. Het gaat om de balans tussen stabiliteit en wendbaarheid:</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {RM_BALANCE.map(([t, d], i) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, background: i ? AI.teal : AI.deep, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <strong style={{ fontSize: 16 }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.5 }}>{d}</span>
            </div>
          ))}
        </div>
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 15, lineHeight: 1.6, color: AI.deep, fontWeight: 600 }}>{RM_COMMIT}</span>
      </Section>

      <Section id="visie-en-roadmap" title="Visie en roadmap">
        <Lead>{RM_CLOSE}</Lead>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {view.open && view.open.vision ? <GoTo onClick={view.open.vision}>Naar de Vision</GoTo> : null}
          {view.open && view.open.artoutcomes ? <GoTo onClick={view.open.artoutcomes}>Naar ART-uitkomsten</GoTo> : null}
        </div>
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5A6478' }}>Bronnen</span>
        {RM_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </>
  );
}
