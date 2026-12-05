import { useState } from 'react';
import { VISION_WHY, VISION_TRAITS, VISION_FORMATS, VISION_FORMATS_TEXT, VISION_TESTS, VISION_ANCHORS, VISION_DRIVES, VISION_COMMS, VISION_ROADMAP, VISION_SOURCES } from '../../content/productVision.js';
import { AI, Section, Lead, GoTo } from '../ai/parts.jsx';

const ANCHOR_COLOR = { data: AI.teal, strategy: AI.purple, tech: AI.deep };

function AnchorButton({ a, active, onPick, style }) {
  const c = ANCHOR_COLOR[a.key];
  return (
    <button onClick={() => onPick(a.key)} aria-pressed={active}
      style={{ padding: '14px 16px', borderRadius: 14, border: `2px solid ${c}`, background: active ? c : '#FFFFFF', color: active ? '#FFFFFF' : c, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 6, transition: 'background .2s, color .2s', ...style }}>
      <strong style={{ fontSize: 15 }}>{a.title}</strong>
      {a.items.map(([t]) => <span key={t} style={{ fontSize: 12, fontWeight: 600, opacity: 0.9 }}>• {t}</span>)}
    </button>
  );
}

/** Plaat: een geloofwaardige visie (vier toetsen) met drie ankers. Klik op een anker voor uitleg. */
function VisionFrame() {
  const [pick, setPick] = useState('data');
  const [data, strategy, tech] = VISION_ANCHORS;
  const cur = VISION_ANCHORS.find((a) => a.key === pick);
  const arrow = (dir) => <span aria-hidden="true" style={{ alignSelf: 'center', justifySelf: 'center', fontSize: 20, fontWeight: 800, color: AI.soft }}>{dir}</span>;
  return (
    <figure style={{ margin: 0, padding: 18, borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 28px minmax(0, 1.5fr) 28px minmax(0, 1fr)', gap: 6, alignItems: 'center' }}>
        <AnchorButton a={data} active={pick === 'data'} onPick={setPick} />
        {arrow('→')}
        <div style={{ padding: 14, borderRadius: 16, background: `linear-gradient(160deg, ${AI.soft}, ${AI.purple})`, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <strong style={{ fontSize: 17, color: '#FFFFFF', textAlign: 'center' }}>Productvisie</strong>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {VISION_TESTS.map(([t, d]) => (
              <div key={t} style={{ padding: 10, borderRadius: 10, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                <strong style={{ fontSize: 13, color: '#FFFFFF' }}>{t}</strong>
                <span style={{ fontSize: 11, lineHeight: 1.4, color: '#EDE5FA' }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
        {arrow('←')}
        <AnchorButton a={strategy} active={pick === 'strategy'} onPick={setPick} />
        <span />
        <span />
        {arrow('↑')}
        <span />
        <span />
        <span />
        <span />
        <AnchorButton a={tech} active={pick === 'tech'} onPick={setPick} style={{ textAlign: 'center', alignItems: 'center' }} />
        <span />
        <span />
      </div>
      <div style={{ padding: 16, borderRadius: 12, background: AI.lilac, borderLeft: `5px solid ${ANCHOR_COLOR[cur.key]}`, display: 'flex', flexDirection: 'column', gap: 10 }} aria-live="polite">
        <strong style={{ fontSize: 15, color: AI.ink }}>{cur.title}</strong>
        {cur.items.map(([t, d]) => (
          <div key={t} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: AI.deep }}>{t}</span>
            <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{d}</span>
          </div>
        ))}
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>Een effectieve visie is gevoed door data, afgestemd op strategie en verankerd in technologie. Klik op een anker voor uitleg.</span>
        <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
      </figcaption>
    </figure>
  );
}

/** Pagina: Vision in AI-Native EDSN. */
export default function ProductVision({ view }) {
  if (!view.page.isVISION) return null;
  const n = VISION_COMMS.loop.length;
  return (
    <>
      <Section id="waarom" title="Waarom een productvisie?">
        {VISION_WHY.map((p) => <Lead key={p.slice(0, 20)}>{p}</Lead>)}
      </Section>

      <Section id="eigenschappen" title="Vier eigenschappen van een effectieve visie">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
          {VISION_TRAITS.map(([t, d], i) => (
            <div key={t} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${i % 2 ? AI.teal : AI.purple}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{d}</span>
            </div>
          ))}
        </div>
        <Lead>Een uitzonderlijke visie maakt toewijding en creativiteit los. Werkt de organisatie er samen aan om haar waar te maken, dan kunnen er bijzondere dingen gebeuren.</Lead>
        <div style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.deep }}>{VISION_FORMATS_TEXT}</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {VISION_FORMATS.map((f) => <span key={f} style={{ padding: '4px 12px', borderRadius: 14, background: '#FFFFFF', border: `1.5px solid ${AI.purple}`, fontSize: 12, fontWeight: 700, color: AI.purple }}>{f}</span>)}
          </div>
        </div>
      </Section>

      <Section id="geloofwaardig" title="Een geloofwaardige visie">
        <Lead>Belangrijke leiders en stakeholders van de ART stellen de visie op, scherpen haar aan en dragen haar uit. Inspiratie alleen is niet genoeg: teams moeten weten wat ze bouwen, voor wie, en welk probleem van de klant het oplost. Een geloofwaardige visie doorstaat vier toetsen en rust op drie ankers.</Lead>
        <VisionFrame />
      </Section>

      <Section id="stuurt" title="Wat de visie aanstuurt">
        <Lead>De visie verbindt alle onderdelen van productontwikkeling.</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {VISION_DRIVES.map(([k, t, d]) => (
            <div key={k} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${AI.purple}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text, flex: 1 }}>{d}</span>
              {view.open && view.open[k] ? <GoTo onClick={view.open[k]}>Naar {t}</GoTo> : null}
            </div>
          ))}
        </div>
      </Section>

      <Section id="communiceren" title="De visie communiceren">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {[['Het menselijke verhaal', VISION_COMMS.human, AI.purple], ['Ingebed in AI-tools en workflows', VISION_COMMS.ai, AI.teal]].map(([t, d, c]) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, border: `2px solid ${c}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 15, color: c }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{d}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: 320, height: 320, flexShrink: 0, margin: '0 16px' }}>
            <svg width="320" height="320" viewBox="0 0 320 320" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
              <circle cx="160" cy="160" r="110" fill="none" stroke={AI.lilacLine} strokeWidth="20" />
              <circle cx="160" cy="160" r="110" fill="none" stroke={AI.purple} strokeWidth="3" strokeDasharray="9 10" className="cf-dash" style={{ animationPlayState: view.play }} />
            </svg>
            {VISION_COMMS.loop.map((l, i) => {
              const a = (-90 + i * (360 / n)) * Math.PI / 180;
              return (
                <span key={l} style={{ position: 'absolute', left: 160 + 110 * Math.cos(a), top: 160 + 110 * Math.sin(a), transform: 'translate(-50%,-50%)', width: 124, padding: '7px 6px', borderRadius: 12, boxSizing: 'border-box', background: i === 0 ? AI.purple : i === 2 ? AI.teal : '#FFFFFF', border: i % 2 ? `2px solid ${AI.purple}` : 0, color: i % 2 ? AI.ink : '#FFFFFF', fontSize: 12, fontWeight: 700, textAlign: 'center', lineHeight: 1.3 }}>{l}</span>
              );
            })}
          </div>
          <div style={{ flex: '1 1 280px' }}><Lead>{VISION_COMMS.loopText}</Lead></div>
        </div>
      </Section>

      <Section id="naar-roadmap" title="Van visie naar roadmap">
        <Lead>{VISION_ROADMAP}</Lead>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ padding: '10px 16px', borderRadius: 12, background: AI.purple, color: '#FFFFFF', fontSize: 14, fontWeight: 700 }}>Visie: waar gaan we heen?</span>
          <span aria-hidden="true" style={{ fontSize: 18, fontWeight: 800, color: AI.purple }}>→</span>
          <span style={{ padding: '10px 16px', borderRadius: 12, background: AI.teal, color: '#FFFFFF', fontSize: 14, fontWeight: 700 }}>Roadmap: hoe denken we er nu te komen?</span>
        </div>
        {view.open && view.open.roadmap ? <GoTo onClick={view.open.roadmap}>Naar de Roadmap</GoTo> : null}
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5A6478' }}>Bronnen</span>
        {VISION_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </>
  );
}
