import { useState } from 'react';
import { INTRO_HERO, INTRO_WHY, INTRO_KEEP, INTRO_SHIFTS, INTRO_COMPARE, INTRO_ROLES, INTRO_STATUS, INTRO_SOURCES } from '../../content/aiIntro.js';
import { AI, Section, Lead, GoTo, HumanAgent } from '../ai/parts.jsx';

const ICONS = {
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z',
  team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M15.5 5.2a3 3 0 0 1 0 5.6M17 14.5a6 6 0 0 1 4 5.5',
  flow: 'M3 12h4l2-5 4 10 2-5h6',
  doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  data: 'M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4',
};

function Icon({ k, size = 22, color = '#FFFFFF' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[k]} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** Basis tegenover AI-Native: met een schuif kies je wat je ziet. */
function Compare() {
  const [side, setSide] = useState('both');
  const seg = (k, l) => (
    <button key={k} onClick={() => setSide(k)} aria-pressed={side === k}
      style={{ minHeight: 34, padding: '0 14px', border: 0, borderRadius: 17, background: side === k ? AI.purple : 'transparent', color: side === k ? '#FFFFFF' : AI.ink, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 700 }}>{l}</button>
  );
  const show = (k) => side === 'both' || side === k;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ alignSelf: 'flex-start', display: 'flex', gap: 4, padding: 4, borderRadius: 22, background: AI.lilac }}>
        {seg('core', 'Basis EDSN')}{seg('both', 'Naast elkaar')}{seg('ai', 'AI-Native EDSN')}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {INTRO_COMPARE.map(([q, a, b]) => (
          <div key={q} style={{ display: 'grid', gridTemplateColumns: side === 'both' ? 'minmax(150px, 0.8fr) 1fr 28px 1fr' : 'minmax(150px, 0.8fr) 2fr', gap: 8, alignItems: 'stretch' }}>
            <span style={{ display: 'flex', alignItems: 'center', fontSize: 13, fontWeight: 700, color: AI.ink }}>{q}</span>
            {show('core') ? <span style={{ padding: '10px 12px', borderRadius: 10, background: '#EEF3F9', borderLeft: '4px solid #1B2A5C', fontSize: 13, lineHeight: 1.45, color: '#2E3A55' }}>{a}</span> : null}
            {side === 'both' ? <span aria-hidden="true" style={{ alignSelf: 'center', textAlign: 'center', fontWeight: 800, color: AI.purple }}>→</span> : null}
            {show('ai') ? <span style={{ padding: '10px 12px', borderRadius: 10, background: AI.lilac, borderLeft: `4px solid ${AI.purple}`, fontSize: 13, lineHeight: 1.45, color: AI.deep, fontWeight: 600 }}>{b}</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Wat betekent het voor jou: kies je rol. */
function Roles() {
  const [pick, setPick] = useState('eng');
  const r = INTRO_ROLES.find((x) => x[0] === pick);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} role="tablist" aria-label="Kies je rol">
        {INTRO_ROLES.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={pick === k} onClick={() => setPick(k)}
            style={{ minHeight: 38, padding: '0 16px', borderRadius: 19, border: `1.5px solid ${pick === k ? AI.purple : '#D5DBE5'}`, background: pick === k ? AI.purple : '#FFFFFF', color: pick === k ? '#FFFFFF' : AI.ink, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 700 }}>{l}</button>
        ))}
      </div>
      <div role="tabpanel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
        {r[2].map((t, i) => (
          <div key={t} style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${[AI.purple, AI.teal, AI.deep][i]}`, display: 'flex', gap: 10 }}>
            <span style={{ flexShrink: 0, width: 26, height: 26, borderRadius: '50%', background: [AI.purple, AI.teal, AI.deep][i], color: '#FFFFFF', fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
            <span style={{ fontSize: 14, lineHeight: 1.55, color: AI.text }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pagina: Introductie AI-Native EDSN. */
export default function AiIntro({ view }) {
  if (!view.page.isINTRO) return null;
  const go = (k) => (view.open && view.open[k] ? view.open[k] : undefined);
  return (
    <>
      <section style={{ padding: '22px 24px', borderRadius: 18, background: `linear-gradient(120deg, ${AI.deep}, ${AI.purple} 70%, ${AI.teal})`, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <HumanAgent size={28} />
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.4, textTransform: 'uppercase', color: '#D9CCF2' }}>{INTRO_HERO.kicker}</span>
        </span>
        <strong style={{ fontSize: 26, lineHeight: 1.2 }}>{INTRO_HERO.title}</strong>
        <span style={{ fontSize: 16, lineHeight: 1.65, color: '#EDE5FA' }}>{INTRO_HERO.lead}</span>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
          {view.startTour ? <button onClick={view.startTour} style={{ minHeight: 42, padding: '0 18px', border: 0, borderRadius: 21, background: '#FFFFFF', color: AI.deep, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 800 }}>▶ Start de rondleiding</button> : null}
          <button onClick={view.close} style={{ minHeight: 42, padding: '0 18px', border: '1.5px solid rgba(255,255,255,0.6)', borderRadius: 21, background: 'transparent', color: '#FFFFFF', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 700 }}>Naar de Big Picture</button>
        </div>
      </section>

      <Section id="waarom" title="Waarom nu?">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {INTRO_WHY.map(([t, d], i) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, background: [AI.lilac, AI.lilac, AI.deep][i], color: i === 2 ? '#FFFFFF' : AI.ink, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: i === 2 ? '#C9B8EC' : AI.purple }}>{i + 1}</span>
              <strong style={{ fontSize: 16 }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.55, color: i === 2 ? '#E4DAF7' : AI.text }}>{d}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="wat-blijft" title="Wat blijft">
        <Lead>{INTRO_KEEP.text}</Lead>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {INTRO_KEEP.items.map((x) => (
            <span key={x} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 20, background: '#EEF3F9', border: '1.5px solid #C9D6E8', fontSize: 13, fontWeight: 600, color: '#1B2A5C' }}>
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="#1B2A5C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>{x}
            </span>
          ))}
        </div>
      </Section>

      <Section id="wat-verandert" title="Wat verandert">
        <Lead>Zes verschuivingen vormen samen AI-Native EDSN. Klik op een kaart voor de uitleg.</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(max(230px, calc((100% - 20px) / 3)), 1fr))', gap: 10 }}>
          {INTRO_SHIFTS.map(([k, t, d, ic], i) => (
            <button key={k} onClick={go(k)} disabled={!go(k)}
              style={{ padding: 16, borderRadius: 14, border: '1.5px solid #E1E6EE', background: '#FFFFFF', cursor: go(k) ? 'pointer' : 'default', fontFamily: 'inherit', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 40, height: 40, borderRadius: 12, background: i % 2 ? AI.teal : AI.purple, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon k={ic} /></span>
                <strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong>
              </span>
              <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{d}</span>
              <span style={{ marginTop: 'auto', fontSize: 12, fontWeight: 800, color: AI.purple }}>Lees meer →</span>
            </button>
          ))}
        </div>
      </Section>

      <Section id="vergelijking" title="Basis en AI-Native naast elkaar">
        <Lead>Wat is er nu eigenlijk anders? Per onderwerp in één regel.</Lead>
        <Compare />
      </Section>

      <Section id="voor-jou" title="Wat betekent het voor jou?">
        <Lead>Kies je rol en zie wat er voor jou verandert.</Lead>
        <Roles />
      </Section>

      <Section id="waar-staan-we" title="Waar staan we?">
        <Lead>AI-Native EDSN is in ontwikkeling. Zo staat het er nu voor.</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
          {INTRO_STATUS.map(([t, c, items]) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `5px solid ${c}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: c }} /><strong style={{ fontSize: 15, color: AI.ink }}>{t}</strong></span>
              {items.map((x) => <span key={x} style={{ display: 'flex', gap: 8, fontSize: 13, lineHeight: 1.5, color: AI.text }}><span aria-hidden="true" style={{ color: c, fontWeight: 800 }}>•</span>{x}</span>)}
            </div>
          ))}
        </div>
      </Section>

      <Section id="verder" title="Hoe verder?">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {view.startTour ? <GoTo primary onClick={view.startTour}>Start de rondleiding</GoTo> : null}
          <GoTo onClick={view.close}>Verken de Big Picture</GoTo>
          {go('teams') ? <GoTo onClick={go('teams')}>Lees over AI-Native teams</GoTo> : null}
        </div>
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {INTRO_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </>
  );
}
