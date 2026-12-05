import { useState } from 'react';
import { OD_WHY, OD_CYCLE_INTRO, OD_CYCLE, OD_TREE_INTRO, OD_TREE, OD_OKR, OD_CATS_INTRO, OD_CATS, OD_SHOTS, OD_SHOTS_NOTE, OD_KR, OD_PERSP_INTRO, OD_PERSP, OD_PERSP_NOTE, OD_BALANCED, OD_EXAMPLE, OD_ALIGN, OD_SOURCES } from '../../content/outcomeDriven.js';
import { AI, Section, Lead, HumanAgent } from '../ai/parts.jsx';

const CAT = Object.fromEntries(OD_CATS.map((c) => [c.key, c]));
const Kicker = ({ children, color = AI.purple }) => <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', color }}>{children}</span>;
const Note = ({ children, strong }) => <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: strong ? 15 : 14, lineHeight: 1.6, color: AI.deep, fontWeight: strong ? 600 : 400 }}>{children}</span>;

/** De cyclus: vijf klikbare stappen met betekenis per niveau. */
function Cycle() {
  const [pick, setPick] = useState(0);
  const c = OD_CYCLE[pick];
  return (
    <figure style={{ margin: 0, padding: 18, borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 10, paddingBottom: 26 }}>
        {OD_CYCLE.map((x, i) => (
          <button key={x.key} onClick={() => setPick(i)} aria-pressed={pick === i}
            style={{ position: 'relative', minHeight: 78, padding: '10px 8px', borderRadius: 12, border: 0, background: pick === i ? AI.deep : i === 4 ? AI.teal : AI.purple, color: '#FFFFFF', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, boxShadow: pick === i ? `0 0 0 3px ${AI.lilacLine}` : 'none' }}>
            <strong style={{ fontSize: 14, textAlign: 'center' }}>{x.title}</strong>
            <span style={{ fontSize: 11, lineHeight: 1.3, textAlign: 'center', color: '#EDE5FA' }}>{x.lead}</span>
            {i < 4 ? <span aria-hidden="true" style={{ position: 'absolute', right: -11, top: '50%', transform: 'translateY(-50%)', color: AI.purple, fontWeight: 800 }}>→</span> : null}
          </button>
        ))}
        <div aria-hidden="true" style={{ position: 'absolute', left: '10%', right: '10%', bottom: 4, height: 18, border: `2.5px dashed ${AI.soft}`, borderTop: 0, borderRadius: '0 0 14px 14px' }} />
        <span aria-hidden="true" style={{ position: 'absolute', left: 'calc(10% - 6px)', bottom: 18, width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: `9px solid ${AI.soft}` }} />
        <span style={{ position: 'absolute', left: '50%', bottom: -4, transform: 'translateX(-50%)', padding: '0 8px', background: '#FFFFFF', fontSize: 11, fontWeight: 800, color: AI.soft }}>FEEDBACK: WERK OF UITKOMST BIJSTUREN</span>
      </div>
      <div style={{ padding: 16, borderRadius: 12, background: AI.lilac, borderLeft: `5px solid ${AI.purple}`, display: 'flex', flexDirection: 'column', gap: 10 }} aria-live="polite">
        <strong style={{ fontSize: 16, color: AI.ink }}>{c.title} {c.lead}</strong>
        <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{c.text}</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
          {[['Portfolio', c.pf], ['ART en team', c.art]].map(([l, d]) => (
            <div key={l} style={{ padding: 10, borderRadius: 10, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Kicker>{l}</Kicker>
              <span style={{ fontSize: 13, lineHeight: 1.5, color: AI.text }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>De outcome-gedreven productontwikkelcyclus. Klik op een stap.</span>
        <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
      </figcaption>
    </figure>
  );
}

function LevelIcon({ k }) {
  const c = '#4E7F7B';
  if (k === 'team') return <HumanAgent size={26} />;
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
      <circle cx="19" cy="19" r="17" fill="#FFFFFF" stroke={c} strokeWidth="2.5" />
      {k === 'pf' ? <path d="M11 12h16M11 17h16M11 22h16M11 27h10" stroke={c} strokeWidth="2.2" strokeLinecap="round" />
        : k === 'pi' ? <path d="M12 19l5 5 9-10" fill="none" stroke={c} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        : <g><circle cx="19" cy="19" r="10" fill="none" stroke={c} strokeWidth="2.2" /><circle cx="19" cy="19" r="4" fill={c} /><path d="M20 18l9-9m-4 0h4v4" stroke={AI.deep} strokeWidth="2.2" fill="none" strokeLinecap="round" /></g>}
    </svg>
  );
}

/** De outcome tree: vier niveaus, doel naar beneden, commitment naar boven. Klik op een niveau. */
function OutcomeTree() {
  const [pick, setPick] = useState('art');
  const t = OD_TREE.find((x) => x.key === pick);
  const arrow = (down) => (
    <div style={{ height: 46, display: 'flex', alignItems: 'center', justifyContent: down ? 'flex-end' : 'flex-start', gap: 8, padding: '0 8px', borderRadius: 10, background: down ? 'linear-gradient(90deg, rgba(31,158,149,0), rgba(31,158,149,0.18))' : 'linear-gradient(270deg, rgba(110,68,184,0), rgba(110,68,184,0.18))' }}>
      {!down ? <span aria-hidden="true" style={{ fontSize: 20, fontWeight: 800, color: AI.soft }}>↑</span> : null}
      <span style={{ fontSize: 13, fontWeight: 700, color: down ? '#16766F' : AI.purple, textAlign: down ? 'right' : 'left', lineHeight: 1.2 }}>{down ? 'Doel communiceren' : 'Commitment communiceren'}</span>
      {down ? <span aria-hidden="true" style={{ fontSize: 20, fontWeight: 800, color: AI.teal }}>↓</span> : null}
    </div>
  );
  return (
    <figure style={{ margin: 0, padding: 18, borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr)', columnGap: 12, rowGap: 6, alignItems: 'center' }}>
        {OD_TREE.map((lv, i) => (
          <div key={lv.key} style={{ display: 'contents' }}>
            <span />
            <button onClick={() => setPick(lv.key)} aria-pressed={pick === lv.key}
              style={{ position: 'relative', height: 74, marginTop: 26, border: 0, borderTop: `3px solid ${AI.purple}`, borderRadius: '50% 50% 0 0 / 100% 100% 0 0', background: pick === lv.key ? `linear-gradient(180deg, ${AI.lilacLine}, #FFFFFF)` : `linear-gradient(180deg, ${AI.lilac}, #FFFFFF)`, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12 }}>
              <span style={{ position: 'absolute', top: -30, left: '50%', transform: 'translateX(-50%)' }}><LevelIcon k={lv.key} /></span>
              <strong style={{ fontSize: 16, color: pick === lv.key ? AI.deep : AI.ink }}>{lv.title}</strong>
            </button>
            <span />
            {i < OD_TREE.length - 1 ? <>{arrow(true)}<span />{arrow(false)}</> : null}
          </div>
        ))}
      </div>
      <div style={{ padding: 16, borderRadius: 12, background: AI.lilac, borderLeft: `5px solid ${AI.purple}`, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }} aria-live="polite">
        <strong style={{ gridColumn: '1 / -1', fontSize: 16, color: AI.ink }}>{t.title}</strong>
        {[['Reikwijdte', t.scope], ['Tijdshorizon', t.horizon], ['Opgesteld door', t.by], ['Goedgekeurd door', t.ok]].map(([l, d]) => (
          <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Kicker>{l}</Kicker>
            <span style={{ fontSize: 13, lineHeight: 1.5, color: AI.text }}>{d}</span>
          </div>
        ))}
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>De outcome tree verbindt niveaus en tijdshorizons: het doel gaat naar beneden, de commitment naar boven. Klik op een niveau.</span>
        <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
      </figcaption>
    </figure>
  );
}

/** Voorbeeld van een outcome tree in OKR's. Klik op een key result om te zien waar het aan bijdraagt. */
function ExampleTree() {
  const [hot, setHot] = useState(null);
  const up = Object.fromEntries(OD_EXAMPLE.flatMap((l) => l.krs.map(([k, , u]) => [k, u])));
  const anc = (k, acc = new Set()) => { (up[k] || []).forEach((p) => { acc.add(p); anc(p, acc); }); return acc; };
  const desc = (k) => { const out = new Set(); let grew = true; out.add(k); while (grew) { grew = false; Object.entries(up).forEach(([c, ps]) => { if (!out.has(c) && ps.some((p) => out.has(p))) { out.add(c); grew = true; } }); } out.delete(k); return out; };
  const ancestors = hot ? anc(hot) : new Set();
  const children = hot ? desc(hot) : new Set();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {OD_EXAMPLE.map((l, i) => (
        <div key={l.level} style={{ marginLeft: `${i * 3}%`, padding: 14, borderRadius: 14, border: '1.5px solid #E1E6EE', borderLeft: `5px solid ${[AI.deep, AI.purple, AI.soft, AI.teal][i]}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap' }}>
            <Kicker color={[AI.deep, AI.purple, AI.soft, AI.teal][i]}>{l.level}</Kicker>
            <strong style={{ fontSize: 15, color: AI.ink }}>{l.obj}</strong>
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 6 }}>
            {l.krs.map(([k, d, u]) => {
              const state = hot === k ? 'self' : ancestors.has(k) ? 'up' : children.has(k) ? 'down' : hot ? 'off' : 'idle';
              return (
                <button key={k} onClick={() => setHot(hot === k ? null : k)} aria-pressed={hot === k}
                  style={{ padding: '8px 10px', borderRadius: 10, border: `1.5px solid ${state === 'self' ? AI.deep : state === 'up' ? AI.purple : state === 'down' ? AI.teal : '#E1E6EE'}`, background: state === 'self' ? AI.deep : state === 'up' ? AI.lilac : state === 'down' ? '#E6F4F3' : '#FFFFFF', opacity: state === 'off' ? 0.45 : 1, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 3, transition: 'opacity .2s' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: state === 'self' ? '#FFFFFF' : AI.purple }}>{k}{u.length ? <span style={{ fontWeight: 600, color: state === 'self' ? '#D9CCF2' : '#5A6478' }}> → {u.join(', ')}</span> : null}</span>
                  <span style={{ fontSize: 12, lineHeight: 1.4, color: state === 'self' ? '#FFFFFF' : AI.text }}>{d}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <span style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>Klik op een key result:</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: AI.lilac, border: `1.5px solid ${AI.purple}` }} />draagt bij aan</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: '#E6F4F3', border: `1.5px solid ${AI.teal}` }} />wordt gevoed door</span>
        <span>Voorbeeld uit AI-Native SAFe (autonome bezorging).</span>
      </span>
    </div>
  );
}

/** Verdieping onderaan de pagina Outcome-Driven Development (AI-Native EDSN). */
export default function OutcomeDriven({ view }) {
  if (!view.page.isOD) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
      <div id="verdieping" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 14, background: `linear-gradient(90deg, ${AI.deep}, ${AI.purple})`, color: '#FFFFFF', scrollMarginTop: 20 }}>
        <HumanAgent size={26} />
        <span style={{ fontSize: 15, fontWeight: 700 }}>Verdieping: outcome-gedreven productontwikkeling in AI-Native SAFe</span>
      </div>
      <Lead>{OD_WHY}</Lead>

      <Section id="od-cyclus" title="Hoe de cyclus werkt">
        <Lead>{OD_CYCLE_INTRO}</Lead>
        <Cycle />
      </Section>

      <Section id="od-tree" title="De outcome tree">
        <Lead>{OD_TREE_INTRO}</Lead>
        <OutcomeTree />
      </Section>

      <Section id="od-okr" title="Uitkomsten als OKR’s">
        <Lead>{OD_OKR.intro}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          <div style={{ padding: 16, borderRadius: 14, background: AI.purple, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 4 }}><strong style={{ fontSize: 16 }}>Objective</strong><span style={{ fontSize: 14 }}>De gewenste uitkomst: wat en waarom. Inspirerend, helder en goed te onthouden.</span></div>
          <div style={{ padding: 16, borderRadius: 14, background: AI.teal, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 4 }}><strong style={{ fontSize: 16 }}>2–5 Key Results</strong><span style={{ fontSize: 14 }}>Hoe weten we dat we het objective hebben bereikt? Voortgang én voorwaarden voor succes.</span></div>
        </div>
        <Note>{OD_OKR.bar}</Note>
      </Section>

      <Section id="od-categorieen" title="Vier categorieën van waardecreatie">
        <Lead>{OD_CATS_INTRO}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
          {['Klantgericht: meer omzet en impact', 'Intern gericht: lagere kosten'].map((side) => (
            <Kicker key={side} color="#5A6478">{side}</Kicker>
          ))}
          {[OD_CATS[0], OD_CATS[1], OD_CATS[2], OD_CATS[3]].map((c) => (
            <div key={c.key} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${c.color}`, display: 'flex', flexDirection: 'column', gap: 6, gridRow: c.key === 'grow' || c.key === 'qual' ? 3 : 2, gridColumn: c.key === 'prod' || c.key === 'grow' ? 1 : 2 }}>
              <strong style={{ fontSize: 15, color: AI.ink }}>{c.title}</strong>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{c.text}</span>
              <span style={{ fontSize: 12, fontStyle: 'italic', color: c.color }}>Voorbeeld: “{c.ex}”</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="od-ambitie" title="Ambitie en risico: roofshot of moonshot">
        <Lead>Elke uitkomst heeft een ambitieniveau, en dat benoemen hoort bij een goed geformuleerde uitkomst. Gaan we behoudend te werk met een resultaat dat vrijwel zeker landt, of wagen we een gedurfde poging met veel potentie en echt risico? AI-Native SAFe gebruikt daarvoor twee beelden uit het werk van Google: mik je op het dak of op de maan?</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {OD_SHOTS.map(([t, d], i) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, background: i ? AI.deep : AI.lilac, color: i ? '#FFFFFF' : AI.ink, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" style={{ flexShrink: 0 }}>
                {i ? <g><circle cx="22" cy="22" r="15" fill="#E9E1F7" /><circle cx="16" cy="18" r="3" fill="#CDBDEB" /><circle cx="27" cy="27" r="4" fill="#CDBDEB" /><circle cx="27" cy="15" r="2" fill="#CDBDEB" /></g>
                  : <g><path d="M6 24 L22 10 L38 24" fill="none" stroke={AI.purple} strokeWidth="3.5" strokeLinejoin="round" /><rect x="11" y="24" width="22" height="14" fill={AI.purple} /><rect x="19" y="29" width="6" height="9" fill="#FFFFFF" /></g>}
              </svg>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <strong style={{ fontSize: 17 }}>{t}</strong>
                <span style={{ fontSize: 14, lineHeight: 1.6, color: i ? '#E4DAF7' : AI.text }}>{d}</span>
              </span>
            </div>
          ))}
        </div>
        <Note>{OD_SHOTS_NOTE}</Note>
      </Section>

      <Section id="od-key-results" title="Key results waarop je kunt sturen">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {[OD_KR.value, OD_KR.measure].map(([t, d, list], i) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, border: `2px solid ${i ? AI.teal : AI.purple}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <strong style={{ fontSize: 16, color: i ? AI.teal : AI.purple }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{d}</span>
              {list.map((x) => <span key={x} style={{ padding: '6px 10px', borderRadius: 8, background: AI.lilac, fontSize: 13, fontWeight: 600, color: AI.deep }}>{x}</span>)}
            </div>
          ))}
        </div>
      </Section>

      <Section id="od-perspectieven" title="Drie perspectieven voor een gebalanceerde set">
        <Lead>{OD_PERSP_INTRO}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {OD_PERSP.map(([t, d, c]) => (
            <div key={t} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${c}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{d}</span>
            </div>
          ))}
        </div>
        <Lead>{OD_PERSP_NOTE}</Lead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr 1fr', gap: 6 }}>
            {['Objective', ...OD_PERSP.map((p) => p[0])].map((h, i) => <span key={h} style={{ padding: '8px 10px', borderRadius: 8, background: i ? OD_PERSP[i - 1][2] : '#EEF2F7', color: i ? '#FFFFFF' : AI.ink, fontSize: 12, fontWeight: 800 }}>{h}</span>)}
          </div>
          {OD_BALANCED.map(([obj, cat, ...krs]) => (
            <div key={obj} style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr 1fr', gap: 6 }}>
              <span style={{ padding: 10, borderRadius: 8, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderLeft: `4px solid ${CAT[cat].color}`, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <strong style={{ fontSize: 13, color: AI.ink }}>{obj}</strong>
                <span style={{ fontSize: 11, color: CAT[cat].color, fontWeight: 700 }}>{CAT[cat].title}</span>
              </span>
              {krs.map((k, i) => <span key={i} style={{ padding: 10, borderRadius: 8, background: k ? AI.lilac : '#F6F8FB', fontSize: 12, lineHeight: 1.45, color: k ? AI.text : '#B8BFCC' }}>{k || '—'}</span>)}
            </div>
          ))}
          <span style={{ fontSize: 12, color: '#5A6478' }}>Voorbeeld uit AI-Native SAFe. Niet elk perspectief past bij elk objective.</span>
        </div>
      </Section>

      <Section id="od-voorbeeld" title="Voorbeeld: een outcome tree in OKR’s">
        <Lead>Zo ziet een outcome tree eruit van portfolio tot team. Elk key result verwijst naar de key results erboven waaraan het bijdraagt; zo is het dagelijkse werk altijd te herleiden naar de strategie.</Lead>
        <ExampleTree />
      </Section>

      <Section id="od-afstemming" title="Strategische afstemming en intentie">
        {OD_ALIGN.map((p, i) => i ? <Note key={i} strong>{p}</Note> : <Lead key={i}>{p}</Lead>)}
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5A6478' }}>Bronnen</span>
        {OD_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </div>
  );
}
