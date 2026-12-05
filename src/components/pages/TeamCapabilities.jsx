import { useState } from 'react';
import { CAPS, CAPS_FLUID, CAPS_OWNERSHIP, CAPS_VA, TEAM_SOURCES } from '../../content/aiTeams.js';
import { AI, Section, Lead, GoTo } from '../ai/parts.jsx';

function Icon({ k, color, size = 54 }) {
  if (k === 'ai') {
    return (
      <svg width={size} height={size} viewBox="0 0 54 54" aria-hidden="true">
        <rect x="14" y="8" width="26" height="20" rx="6" fill={color} /><circle cx="22" cy="18" r="3" fill="#FFFFFF" /><circle cx="32" cy="18" r="3" fill="#FFFFFF" />
        <path d="M27 8V3" stroke={color} strokeWidth="3" strokeLinecap="round" /><rect x="17" y="31" width="20" height="17" rx="4" fill={color} />
        <path d="M13 38h-5M41 38h5" stroke={color} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 54 54" aria-hidden="true">
      <circle cx="27" cy="15" r="10" fill="#8A8F99" />
      <path d={k === 'domain' ? 'M11 50 L15 32 a12 9 0 0 1 24 0 L43 50Z' : 'M9 50v-10a12 11 0 0 1 12-11h12a12 11 0 0 1 12 11v10z'} fill={color} />
    </svg>
  );
}

/** Pagina: Product · Builder(s) · Domain Expert, de capabilities van een AI-Native team. */
export default function TeamCapabilities({ view }) {
  const [pick, setPick] = useState('product');
  if (!view.page.isTEAMCAP) return null;
  const c = CAPS.find((x) => x.key === pick);
  return (
    <>
      <Section id="capabilities" title="Capabilities in plaats van rollen">
        <Lead>AI-Native teams combineren menselijke creativiteit met de snelheid van AI. Anders dan traditionele teams werken ze niet met strak afgebakende rollen, maar met capabilities die ze samen inbrengen. Welke rollen die invullen kan verschillen; er zijn vier capabilities nodig om waarde te leveren. Klik op een capability.</Lead>
        <figure style={{ margin: 0, padding: 18, borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }} role="tablist" aria-label="Capabilities van een AI-Native team">
            {CAPS.map((x) => (
              <button key={x.key} role="tab" aria-selected={pick === x.key} onClick={() => setPick(x.key)}
                style={{ padding: '14px 8px', borderRadius: 14, border: `2px solid ${pick === x.key ? x.color : '#E1E6EE'}`, background: pick === x.key ? AI.lilac : '#FFFFFF', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <Icon k={x.key} color={x.color} />
                <strong style={{ fontSize: 15, color: AI.ink }}>{x.title}</strong>
                <span style={{ fontSize: 12, lineHeight: 1.4, color: AI.text, textAlign: 'center' }}>{x.short}</span>
              </button>
            ))}
          </div>
          <div role="tabpanel" style={{ padding: 16, borderRadius: 12, background: AI.lilac, borderLeft: `5px solid ${c.color}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <strong style={{ fontSize: 17, color: AI.ink }}>{c.title}</strong>
            <span style={{ fontSize: 14, lineHeight: 1.65, color: AI.text }}>{c.text}</span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: '#5A6478' }}>{c.rolesLabel || (c.key === 'ai' ? 'Vormen' : 'Typische rollen')}</span>
              {c.roles.map((r) => <span key={r} style={{ padding: '4px 12px', borderRadius: 14, background: '#FFFFFF', border: `1.5px solid ${c.color}`, fontSize: 12, fontWeight: 700, color: c.color }}>{r}</span>)}
            </div>
            {c.edsn ? <span style={{ fontSize: 13, color: AI.deep }}><strong>Bij EDSN: </strong>{c.edsn.replace(/^Bij EDSN /, '')}</span> : null}
          </div>
          <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
            <span>De capabilities van een AI-Native team.</span>
            <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
          </figcaption>
        </figure>
      </Section>

      <Section id="vloeiend" title="Vloeiend wisselen, samen eigenaar">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {[['Vloeiend wisselen', CAPS_FLUID, AI.purple], ['Collectief eigenaarschap', CAPS_OWNERSHIP, AI.teal]].map(([t, d, col]) => (
            <div key={t} style={{ padding: 16, borderRadius: 14, border: `2px solid ${col}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <strong style={{ fontSize: 15, color: col }}>{t}</strong>
              <span style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{d}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="value-architect" title="De AI Value Architect">
        <span style={{ padding: '14px 18px', borderRadius: 14, background: `linear-gradient(90deg, ${AI.deep}, ${AI.purple})`, color: '#FFFFFF', fontSize: 14, lineHeight: 1.65 }}>{CAPS_VA}</span>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {view.open && view.open.architects ? <GoTo onClick={view.open.architects}>Naar de AI Value Architect</GoTo> : null}
          {view.open && view.open.teams ? <GoTo onClick={view.open.teams}>Naar AI-Native Teams</GoTo> : null}
        </div>
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5A6478' }}>Bronnen</span>
        {TEAM_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </>
  );
}
