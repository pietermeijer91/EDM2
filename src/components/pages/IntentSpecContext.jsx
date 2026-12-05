import { useState } from 'react';
import { ISC_INTRO, ISC_PILLARS, ISC_PILLARS_NOTE, ISC_INTENT as I, ISC_SPEC as S, ISC_CONTEXT as C, ISC_PRACTICE as P, ISC_SOURCES } from '../../content/intent.js';
import { AI, Section, Lead, GoTo } from '../ai/parts.jsx';

const PILLAR_COLOR = { intent: AI.purple, spec: AI.deep, context: AI.teal };
const PILLAR_ANCHOR = { intent: 'intentie', spec: 'specificaties', context: 'context' };

function Kicker({ children, color = AI.purple }) {
  return <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', color }}>{children}</span>;
}

function Card({ title, sub, children, color = AI.purple, style }) {
  return (
    <div style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${color}`, display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {sub ? <Kicker color={color}>{sub}</Kicker> : null}
      <strong style={{ fontSize: 15, color: AI.ink }}>{title}</strong>
      <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{children}</span>
    </div>
  );
}

function Checks({ items, color = AI.purple }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 8 }}>
      {items.map(([t, d]) => (
        <span key={t} style={{ display: 'flex', gap: 8, padding: '10px 12px', borderRadius: 10, background: AI.lilac, fontSize: 13, lineHeight: 1.45, color: AI.text }}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }}><circle cx="8" cy="8" r="7" fill={color} /><path d="M4.8 8.2 7 10.4l4.2-4.6" fill="none" stroke="#FFFFFF" strokeWidth="1.8" /></svg>
          <span><strong style={{ color: AI.ink }}>{t}</strong>: {d}</span>
        </span>
      ))}
    </div>
  );
}

/** Plaat: visie en uitkomsten bovenaan, drie pijlers, de pipeline eronder en leren dat terugstroomt. */
function Stack() {
  const go = (id) => { try { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} };
  return (
    <figure style={{ margin: 0, padding: 18, borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 46px', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ padding: '10px 14px', borderRadius: 12, background: AI.lilac, border: `1.5px solid ${AI.lilacLine}`, textAlign: 'center', fontSize: 14, fontWeight: 700, color: AI.deep }}>Productvisie en ART-uitkomsten: het uiteindelijke waarom</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            {ISC_PILLARS.map((p) => (
              <button key={p.key} onClick={() => go(PILLAR_ANCHOR[p.key])} style={{ padding: 14, borderRadius: 14, border: 0, background: PILLAR_COLOR[p.key], color: '#FFFFFF', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 22, fontWeight: 800 }}>{p.q}</span>
                <strong style={{ fontSize: 16 }}>{p.title}</strong>
                <span style={{ fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.88)' }}>{p.text}</span>
                <span style={{ fontSize: 12, fontWeight: 700, marginTop: 'auto' }}>Lees meer ↓</span>
              </button>
            ))}
          </div>
          <div style={{ padding: '10px 14px', borderRadius: 12, background: `linear-gradient(90deg, ${AI.soft}, ${AI.purple})`, textAlign: 'center', fontSize: 14, fontWeight: 700, color: '#FFFFFF' }}>AI Agent Pipeline: Discover · Specify · Build · Validate · Release</div>
        </div>
        <div aria-hidden="true" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', top: 64, bottom: 20, left: 10, width: 18, border: `3px solid ${AI.teal}`, borderLeft: 0, borderRadius: '0 14px 14px 0' }} />
          <span style={{ position: 'absolute', top: 56, left: 2, width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderRight: `11px solid ${AI.teal}` }} />
          <span style={{ position: 'relative', writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: 11, fontWeight: 800, letterSpacing: 1, color: AI.teal, background: '#FFFFFF', padding: '6px 0', marginLeft: 20 }}>LEREN STROOMT TERUG</span>
        </div>
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>Intentie, specificaties en context sturen AI-Native uitvoering en levering. Klik op een pijler om verder te lezen.</span>
        <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
      </figcaption>
    </figure>
  );
}

/** Plaat: de vijf aspecten van productcontext, met een EDSN-voorbeeld per aspect. */
function ContextWheel() {
  const [pick, setPick] = useState(0);
  const [t, d, e] = C.aspects[pick];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 8 }} role="tablist" aria-label="Aspecten van productcontext">
        {C.aspects.map(([name], i) => (
          <button key={name} role="tab" aria-selected={pick === i} onClick={() => setPick(i)}
            style={{ minHeight: 48, borderRadius: 12, border: `2px solid ${AI.teal}`, background: pick === i ? AI.teal : '#FFFFFF', color: pick === i ? '#FFFFFF' : AI.teal, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 800 }}>
            {name}
          </button>
        ))}
      </div>
      <div role="tabpanel" style={{ padding: 16, borderRadius: 12, background: AI.lilac, borderLeft: `5px solid ${AI.teal}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <strong style={{ fontSize: 16, color: AI.ink }}>{t}context</strong>
        <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{d}</span>
        <span style={{ fontSize: 13, lineHeight: 1.5, color: AI.deep }}><strong>Bij EDSN: </strong>{e}</span>
      </div>
    </div>
  );
}

/** Pagina: Intent, Specifications, and Context in AI-Native EDSN. */
export default function IntentSpecContext({ view }) {
  if (!view.page.isISC) return null;
  return (
    <>
      <Section id="drie-pijlers" title="Drie pijlers, één geheel">
        <Lead>{ISC_INTRO}</Lead>
        <Stack />
        <Lead>{ISC_PILLARS_NOTE}</Lead>
      </Section>

      {/* ===== INTENTIE ===== */}
      <Section id="intentie" title="Intentie: het waarom">
        <Lead>{I.intro}</Lead>
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 14, lineHeight: 1.6, color: AI.deep }}>{I.ai}</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Kicker>Van visie naar specificatie</Kicker>
          {I.ladder.map(([t, d, k], i) => (
            <div key={t} style={{ marginLeft: `${i * 4}%`, display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 10, background: i === 2 || i === 3 ? AI.purple : i === 4 ? AI.deep : AI.lilac, color: i >= 2 ? '#FFFFFF' : AI.deep }}>
              <strong style={{ fontSize: 14, minWidth: 160 }}>{t}</strong>
              <span style={{ fontSize: 13, opacity: 0.9, flex: 1 }}>{d}</span>
              {k && view.open && view.open[k] ? <button onClick={view.open[k]} style={{ border: 0, background: 'none', color: AI.purple, fontFamily: 'inherit', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>Bekijk →</button> : null}
            </div>
          ))}
        </div>
      </Section>

      <Section id="strategie-intentie" title="Strategie-intentie">
        <Lead>{I.strategy}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {[I.play, I.win].map(([t, d], i) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, background: i ? AI.deep : AI.purple, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 17 }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.6, color: '#EDE5FA' }}>{d}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <Kicker color="#5A6478">Vastgelegd in bijvoorbeeld</Kicker>
          {I.artifacts.map((a) => <span key={a} style={{ padding: '4px 12px', borderRadius: 14, border: `1.5px solid ${AI.purple}`, fontSize: 12, fontWeight: 700, color: AI.purple }}>{a}</span>)}
        </div>
        <Lead>{I.artifactsNote}</Lead>
      </Section>

      <Section id="uitvoeringsintentie" title="Uitvoeringsintentie">
        <Lead>{I.exec}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {I.execTypes.map(([t, s, d], i) => <Card key={t} title={t} sub={s} color={i ? AI.purple : AI.teal}>{d}</Card>)}
        </div>
        <Lead>{I.execNote}</Lead>
      </Section>

      <Section id="mensenhanden" title="Intentie blijft in mensenhanden">
        <Lead>{I.human.intro}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {[['Agents ondersteunen', I.human.agents, AI.teal], ['Mensen beslissen', I.human.people, AI.purple]].map(([t, items, c]) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, border: `2px solid ${c}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <strong style={{ fontSize: 15, color: c }}>{t}</strong>
              {items.map((x) => <span key={x} style={{ display: 'flex', gap: 8, fontSize: 14, color: AI.text }}><span aria-hidden="true" style={{ color: c, fontWeight: 800 }}>•</span>{x}</span>)}
            </div>
          ))}
        </div>
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 15, lineHeight: 1.6, color: AI.deep, fontWeight: 600 }}>{I.human.internal}</span>
      </Section>

      {/* ===== SPECIFICATIES ===== */}
      <Section id="specificaties" title="Specificaties: het wat en hoe">
        <Lead>{S.intro}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {S.types.map(([t, d], i) => <Card key={t} title={t} sub={`Type ${i + 1}`} color={i ? AI.teal : AI.deep}>{d}</Card>)}
        </div>
      </Section>

      <Section id="functionaliteit" title="Functionaliteitsspecificaties">
        <Kicker>Anatomie</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', borderRadius: 12, overflow: 'hidden', border: '1.5px solid #E1E6EE' }}>
          {S.anatomy.map(([t, d], i) => (
            <div key={t} style={{ padding: 14, background: ['#FAF8FD', '#F4F2FA', '#ECE7F7'][i], display: 'flex', flexDirection: 'column', gap: 6, borderLeft: i ? '1.5px solid #E1E6EE' : 0 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 26, height: 26, borderRadius: '50%', background: AI.deep, color: '#FFFFFF', fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                <strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong>
              </span>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{d}</span>
            </div>
          ))}
        </div>
        <Kicker>Levensduur</Kicker>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {S.life.map(([t, s, d], i) => <Card key={t} title={t} sub={s} color={i ? AI.purple : AI.soft}>{d}</Card>)}
        </div>
        <Kicker>Een goede functionaliteitsspecificatie is</Kicker>
        <Checks items={S.goodFunc} />
      </Section>

      <Section id="policies" title="Policyspecificaties">
        <Lead>Drie soorten policy bepalen waaraan een oplossing moet voldoen.</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {S.policies.map(([t, d]) => <Card key={t} title={t} color={AI.teal}>{d}</Card>)}
        </div>
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 14, lineHeight: 1.6, color: AI.deep }}>{S.reach}</span>
        <Kicker color={AI.teal}>Een goede policyspecificatie is</Kicker>
        <Checks items={S.goodPol} color={AI.teal} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {view.open && view.open.aipol ? <GoTo onClick={view.open.aipol}>Naar Embedded Policies</GoTo> : null}
        </div>
      </Section>

      <Section id="context-en-spec" title="Hoe context een specificatie vormt">
        <Lead>{S.context}</Lead>
      </Section>

      {/* ===== CONTEXT ===== */}
      <Section id="context" title="Context: het waar">
        <Lead>{C.intro}</Lead>
        <ContextWheel />
      </Section>

      <Section id="actueel" title="Context actueel houden">
        <Lead>{C.current}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {C.split.map(([t, d], i) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, background: i ? AI.purple : AI.teal, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 16 }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.55 }}>{d}</span>
            </div>
          ))}
        </div>
        <Lead>{C.depth}</Lead>
      </Section>

      {/* ===== IN DE PRAKTIJK ===== */}
      <Section id="praktijk" title="Hoe het in de praktijk voelt">
        <Lead>{P.intro}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 0, position: 'relative' }}>
          <div aria-hidden="true" style={{ position: 'absolute', left: '12%', right: '12%', top: 21, height: 3, background: AI.lilacLine }} />
          {P.flow.map(([who, d, k], i) => (
            <div key={i} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center', padding: '0 8px' }}>
              <span style={{ width: 44, height: 44, borderRadius: '50%', background: k === 'human' ? AI.purple : AI.teal, color: '#FFFFFF', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 4px #FFFFFF' }}>{i + 1}</span>
              <Kicker color={k === 'human' ? AI.purple : AI.teal}>{who}</Kicker>
              <span style={{ fontSize: 13, lineHeight: 1.5, color: AI.ink, fontWeight: 600 }}>{d}</span>
            </div>
          ))}
        </div>
        <Lead>{P.autonomy}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {P.keep.map(([t, d], i) => <Card key={t} title={t} color={[AI.purple, AI.teal, AI.deep][i]}>{d}</Card>)}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {view.open && view.open.pipeline ? <GoTo onClick={view.open.pipeline}>Naar de AI Agent Pipeline</GoTo> : null}
          {view.open && view.open.data ? <GoTo onClick={view.open.data}>Naar Curated Data</GoTo> : null}
        </div>
      </Section>

      <Section id="samenwerken" title="Het samenwerkingsvoordeel van een ART">
        <Lead>{P.close}</Lead>
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5A6478' }}>Bronnen</span>
        {ISC_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </>
  );
}
