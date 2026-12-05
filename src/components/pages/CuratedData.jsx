import { DATA_INTRO, DATA_KINDS, DATA_TRAITS, DATA_FLOW, DATA_TYPES, DATA_CONNECTED, DATA_PRODUCTS, DATA_PRIORITY, DATA_QUALITY, DATA_OWNERSHIP, DATA_AI, DATA_SOURCES } from '../../content/curatedData.js';
import { useState } from 'react';
import { AI, Section, Lead } from '../ai/parts.jsx';

const TYPE_COLOR = { intent: AI.purple, context: AI.soft, spec: AI.deep, perf: AI.teal, feedback: '#2F7FC1' };
const STATE_COLOR = { low: AI.teal, mid: '#C9A227', high: '#C2554B' };

function Pill({ children, color = AI.purple, solid = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 700, background: solid ? color : '#FFFFFF', color: solid ? '#FFFFFF' : color, border: `1.5px solid ${color}` }}>{children}</span>
  );
}

function Example({ children }) {
  return (
    <span style={{ fontSize: 12, lineHeight: 1.5, color: AI.deep, background: AI.lilac, borderRadius: 8, padding: '6px 10px' }}>
      <strong>Bij EDSN: </strong>{children}
    </span>
  );
}

/** Plaat: curated data voedt elke stap van de cyclus. Hover of focus op een balk toont welke stappen hij voedt. */
function DataFlow() {
  const [hot, setHot] = useState(null);
  const { nodes, bars } = DATA_FLOW;
  const fed = new Set(hot ? bars.filter((b) => b[0] === hot).flatMap(([, , c, n]) => Array.from({ length: n }, (_, i) => c + i)) : []);
  const pct = (c) => `${(c - 0.5) * 20}%`;
  const rows = 4, rowH = 40, top = 104, busY = top + rows * (rowH + 8) + 26;
  return (
    <figure style={{ margin: 0, padding: '22px 18px 16px', borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ position: 'relative', height: busY + 70 }}>
        {/* verticale lijnen en de databus */}
        <svg width="100%" height={busY + 2} style={{ position: 'absolute', inset: 0, overflow: 'visible' }} aria-hidden="true">
          {nodes.map((_, i) => (
            <line key={i} x1={pct(i + 1)} x2={pct(i + 1)} y1={88} y2={busY} stroke={fed.has(i + 1) ? AI.purple : AI.teal} strokeWidth={fed.has(i + 1) ? 3 : 2} />
          ))}
          <line x1={pct(1)} x2={pct(5)} y1={busY} y2={busY} stroke={AI.teal} strokeWidth="2" />
        </svg>
        {/* pijlpunten naar de stappen */}
        {nodes.map((_, i) => (
          <span key={i} aria-hidden="true" style={{ position: 'absolute', left: pct(i + 1), top: 80, transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: `9px solid ${fed.has(i + 1) ? AI.purple : AI.teal}` }} />
        ))}
        {/* stappen van de cyclus */}
        {nodes.map(([t, s], i) => (
          <div key={t} style={{ position: 'absolute', top: 0, left: `calc(${i * 20}% + 6px)`, width: 'calc(20% - 12px)', height: 80, boxSizing: 'border-box', padding: '6px 8px', borderRadius: 12,
            background: fed.has(i + 1) ? AI.deep : AI.purple, boxShadow: fed.has(i + 1) ? `0 0 0 3px ${AI.lilacLine}` : 'none', transition: 'background .2s, box-shadow .2s',
            color: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 2 }}>
            <strong style={{ fontSize: t.length > 30 ? 11 : 14, lineHeight: 1.2 }}>{t}</strong>
            <span style={{ fontSize: 11, color: '#E4DAF7' }}>({s})</span>
            {i < nodes.length - 1 ? <span aria-hidden="true" style={{ position: 'absolute', right: -13, top: 30, fontSize: 16, fontWeight: 800, color: AI.purple }}>→</span> : null}
          </div>
        ))}
        {/* databalken */}
        {bars.map(([k, label, c, n, r], i) => {
          const on = hot === k;
          return (
            <button key={i} onMouseEnter={() => setHot(k)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(k)} onBlur={() => setHot(null)}
              aria-label={`${label}: voedt ${Array.from({ length: n }, (_, j) => nodes[c - 1 + j][1]).join(', ')}`}
              style={{ position: 'absolute', top: top + (r - 1) * (rowH + 8), left: `calc(${(c - 1) * 20}% + 4px)`, width: `calc(${n * 20}% - 8px)`, height: rowH,
                border: `1.5px solid ${on ? AI.teal : '#7FB8B3'}`, borderRadius: 8, background: on ? AI.teal : '#A9D3CF', color: on ? '#FFFFFF' : AI.deep,
                fontFamily: 'inherit', fontSize: 14, fontWeight: 700, cursor: 'pointer', transition: 'background .2s, color .2s' }}>
              {label}
            </button>
          );
        })}
        {/* curated data-bron */}
        <div style={{ position: 'absolute', left: '50%', top: busY - 22, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, background: '#FFFFFF', padding: '0 10px' }}>
          <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
            <ellipse cx="18" cy="9" rx="13" ry="5" fill={AI.deep} />
            <path d="M5 9v24c0 2.8 5.8 5 13 5s13-2.2 13-5V9c0 2.8-5.8 5-13 5S5 11.8 5 9z" fill={AI.deep} />
            <path d="M5 17c0 2.8 5.8 5 13 5s13-2.2 13-5M5 25c0 2.8 5.8 5 13 5s13-2.2 13-5" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
            <path d="M31 20l9 3v8c0 5-4 8.5-9 10-5-1.5-9-5-9-10v-8z" fill={AI.teal} stroke="#FFFFFF" strokeWidth="1.6" />
          </svg>
          <strong style={{ fontSize: 13, color: AI.ink }}>Curated Data</strong>
        </div>
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>Curated data voedt elke stap van de outcome-gedreven productontwikkelcyclus. Ga met de muis over een balk om te zien welke stappen hij voedt.</span>
        <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
      </figcaption>
    </figure>
  );
}

/** Pagina: Curated Data (AI-Native EDSN). */
export default function CuratedData({ view }) {
  if (!view.page.isDATA) return null;
  return (
    <>
      <Section id="wat-is-het" title="Wat is gecureerde data?">
        <Lead>{DATA_INTRO}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {DATA_KINDS.map((k, i) => (
            <div key={k.title} style={{ padding: 18, borderRadius: 14, background: i === 0 ? AI.lilac : AI.deep, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', color: i === 0 ? AI.purple : '#C9B8EC' }}>Soort {i + 1}</span>
              <strong style={{ fontSize: 18, color: i === 0 ? AI.ink : '#FFFFFF' }}>{k.title}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.6, color: i === 0 ? AI.text : '#E4DAF7' }}>{k.text}</span>
              <span style={{ fontSize: 13, lineHeight: 1.5, fontStyle: 'italic', color: i === 0 ? AI.purple : '#C9B8EC' }}>{k.edsn}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="kenmerken" title="Vier kenmerken en één fundament">
        <Lead>Data is gecureerd als ze aan vier kenmerken voldoet. Eronder ligt eigenaarschap: zonder eigenaar blijft geen van de vier lang overeind.</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
          {DATA_TRAITS.map(([t, d], i) => (
            <div key={t} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${i % 2 ? AI.teal : AI.purple}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong>
              <span style={{ fontSize: 13, lineHeight: 1.5, color: AI.text }}>{d}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: '12px 16px', borderRadius: 12, background: `linear-gradient(90deg, ${AI.soft}, ${AI.purple})`, color: '#FFFFFF', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 15 }}>Eigenaarschap</strong>
          <span style={{ fontSize: 13, lineHeight: 1.5, color: '#F1EBFB' }}>Elke gecureerde dataset heeft een eigenaar die erover beslist en een steward die haar op niveau houdt.</span>
        </div>
      </Section>

      <Section id="cyclus" title="Data die productontwikkeling voedt">
        <Lead>De outcome-gedreven productontwikkelcyclus draait op data. In elke stap bepaalt de kwaliteit van die data of de cyclus optimaal werkt of juist hapert. Vijf soorten data spelen daarin een rol.</Lead>
        <DataFlow />
        {[['Richting: waarom, waar en wat', DATA_TYPES.slice(0, 3)], ['Terugkoppeling: werkt het en waarom', DATA_TYPES.slice(3)]].map(([label, group]) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', color: '#5A6478' }}>{label}</span>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${group.length === 3 ? 220 : 300}px, 1fr))`, gap: 12 }}>
          {group.map((d) => {
            const c = TYPE_COLOR[d.key];
            return (
              <div key={d.key} style={{ padding: 16, borderRadius: 14, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderLeft: `5px solid ${c}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                  <strong style={{ fontSize: 17, color: AI.ink }}>{d.title}</strong>
                  <span style={{ fontSize: 12, fontWeight: 800, color: c }}>{d.q}</span>
                </div>
                <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{d.text}</span>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: '#5A6478' }}>Voedt</span>
                  {d.feeds.map((f) => <Pill key={f} color={c}>{f}</Pill>)}
                </div>
                <Example>{d.edsn}</Example>
              </div>
            );
          })}
        </div>
        </div>
        ))}
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 15, lineHeight: 1.6, color: AI.deep, fontWeight: 600 }}>{DATA_CONNECTED}</span>
      </Section>

      <Section id="producten" title="Data die producten onderscheidt">
        <Lead>{DATA_PRODUCTS.intro}</Lead>
        <Lead>{DATA_PRODUCTS.create}</Lead>
        <span style={{ fontSize: 15, fontWeight: 700, color: AI.ink }}>Drie vragen voor Product Management</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DATA_PRODUCTS.questions.map(([q, a], i) => (
            <div key={q} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: 14, borderRadius: 12, border: '1.5px solid #E1E6EE', background: '#FFFFFF' }}>
              <span style={{ flexShrink: 0, width: 34, height: 34, borderRadius: '50%', background: AI.purple, color: '#FFFFFF', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <strong style={{ fontSize: 15, color: AI.ink }}>{q}</strong>
                <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{a}</span>
              </div>
            </div>
          ))}
        </div>
        <Example>de centrale ketendata is uniek en lastig na te maken, en tegelijk gevoelig: persoonsgegevens en marktgevoelige informatie. Vraag 3 weegt hier daarom extra zwaar.</Example>
      </Section>

      <Section id="prioriteren" title="Wat cureren we eerst?">
        <Lead>{DATA_PRIORITY.intro}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 0, borderRadius: 12, overflow: 'hidden', border: '1.5px solid #E1E6EE' }}>
          {DATA_PRIORITY.states.map(([t, d, lvl]) => (
            <div key={t} style={{ padding: 14, background: '#FFFFFF', borderTop: `5px solid ${STATE_COLOR[lvl]}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 14, color: AI.ink }}>{t}</strong>
              <span style={{ fontSize: 13, lineHeight: 1.5, color: AI.text }}>{d}</span>
              <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: STATE_COLOR[lvl] }}>{{ low: 'Lage kosten', mid: 'Gemiddelde kosten', high: 'Hoge kosten' }[lvl]}</span>
            </div>
          ))}
        </div>
        <span style={{ fontSize: 13, color: '#5A6478' }}>{DATA_PRIORITY.statesNote}</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {DATA_PRIORITY.steps.map(([t, d], i) => (
            <div key={t} style={{ padding: 14, borderRadius: 12, background: i === 2 ? AI.deep : AI.lilac, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 15, color: i === 2 ? '#FFFFFF' : AI.ink }}>{t}</strong>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: i === 2 ? '#E4DAF7' : AI.text }}>{d}</span>
            </div>
          ))}
        </div>
        <Lead>{DATA_PRIORITY.balance}</Lead>
      </Section>

      <Section id="kwaliteiten" title="Kwaliteiten in detail">
        <Lead>De ISO-norm voor datakwaliteit (ISO/IEC 25012) noemt een lange lijst kwaliteiten. Gegroepeerd per kenmerk ziet dat er zo uit.</Lead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {DATA_QUALITY.map(([cat, why, qs], i) => (
            <div key={cat} style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 260px) minmax(0, 1fr)', gap: 16, padding: 14, borderRadius: 12, border: '1.5px solid #E1E6EE', borderLeft: `5px solid ${i % 2 ? AI.teal : AI.purple}`, background: '#FFFFFF' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <strong style={{ fontSize: 15, color: AI.ink }}>{cat}</strong>
                <span style={{ fontSize: 12, lineHeight: 1.5, color: '#5A6478' }}>{why}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 8 }}>
                {qs.map(([q, d]) => (
                  <div key={q} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: AI.ink }}>{q}</span>
                    <span style={{ fontSize: 12, lineHeight: 1.45, color: AI.text }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="eigenaarschap" title="Eigenaarschap: het fundament">
        <Lead>{DATA_OWNERSHIP.intro}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {DATA_OWNERSHIP.roles.map(([t, d], i) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, background: i === 0 ? AI.purple : AI.teal, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 17 }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.55 }}>{d}</span>
            </div>
          ))}
        </div>
        <span style={{ fontSize: 12, color: '#5A6478' }}>Deze scheiding tussen verantwoordelijkheid en dagelijkse zorg komt uit DAMA-DMBOK.</span>
        <Lead>{DATA_OWNERSHIP.reach}</Lead>
      </Section>

      <Section id="ai-helpt" title="AI helpt bij cureren">
        <Lead>{DATA_AI.intro}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {[['AI en automatisering nemen over', DATA_AI.machine, AI.teal], ['Mensen houden het oordeel', DATA_AI.human, AI.purple]].map(([t, items, c]) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, border: `2px solid ${c}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <strong style={{ fontSize: 15, color: c }}>{t}</strong>
              {items.map((x) => (
                <span key={x} style={{ display: 'flex', gap: 8, fontSize: 14, lineHeight: 1.5, color: AI.text }}>
                  <span aria-hidden="true" style={{ color: c, fontWeight: 800 }}>•</span>{x}
                </span>
              ))}
            </div>
          ))}
        </div>
        <Lead>{DATA_AI.advice}</Lead>
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 15, lineHeight: 1.6, color: AI.deep, fontWeight: 600 }}>{DATA_AI.loop}</span>
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5A6478' }}>Bronnen</span>
        {DATA_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </>
  );
}
