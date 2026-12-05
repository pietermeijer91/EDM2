import { DATA_INTRO, DATA_KINDS, DATA_TRAITS, DATA_CYCLE_STAGES, DATA_TYPES, DATA_CONNECTED, DATA_PRODUCTS, DATA_PRIORITY, DATA_QUALITY, DATA_OWNERSHIP, DATA_AI, DATA_SOURCES } from '../../content/curatedData.js';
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', padding: '10px 14px', borderRadius: 12, background: AI.lilac }}>
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', color: AI.purple, marginRight: 6 }}>De cyclus</span>
          {DATA_CYCLE_STAGES.map((s, i) => (
            <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Pill solid color={AI.purple}>{s}</Pill>
              <span aria-hidden="true" style={{ color: AI.purple, fontWeight: 800 }}>{i < DATA_CYCLE_STAGES.length - 1 ? '→' : '↺'}</span>
            </span>
          ))}
        </div>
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
