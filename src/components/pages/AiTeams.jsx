import { useState } from 'react';
import { TEAM_WHAT, TEAM_SIZE, TEAM_BALANCE, CAPS, ASR_INTRO, ASR, ASR_FLOW, ASR_COMBINE, WEEK, WEEK_NOTE, OUTPUTS_INTRO, OUTPUTS, OUTPUTS_OVER, TOOLS, TOOLS_NOTE, CADENCE_INTRO, CADENCE_ALIGN, CADENCE_SR, CADENCE_SR_NOTE, CULTURE_INTRO, CULTURE, TEAM_SOURCES } from '../../content/aiTeams.js';
import { AI, Section, Lead, GoTo } from '../ai/parts.jsx';
import TeamFlowFigure from '../ai/TeamFlowFigure.jsx';

const ASR_COLOR = Object.fromEntries(ASR.map((a) => [a.key, a.color]));

function Card({ title, sub, children, color = AI.purple }) {
  return (
    <div style={{ padding: 14, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E1E6EE', borderTop: `4px solid ${color}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {sub ? <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', color }}>{sub}</span> : null}
      <strong style={{ fontSize: 15, color: AI.ink }}>{title}</strong>
      <span style={{ fontSize: 13, lineHeight: 1.55, color: AI.text }}>{children}</span>
    </div>
  );
}

/** Align, sense en respond als drie klikbare ringen met uitleg. */
function AsrPicker() {
  const [pick, setPick] = useState('align');
  const a = ASR.find((x) => x.key === pick);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'center' }} role="tablist" aria-label="Align, sense en respond">
        {ASR.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={pick === x.key} onClick={() => setPick(x.key)}
            style={{ width: 150, height: 150, marginLeft: i ? -22 : 0, borderRadius: '50%', border: `14px solid ${x.color}`, background: pick === x.key ? x.color : 'rgba(255,255,255,0.85)', color: pick === x.key ? '#FFFFFF' : AI.ink, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, position: 'relative', zIndex: pick === x.key ? 2 : 1, transition: 'background .2s' }}>
            <strong style={{ fontSize: 17, letterSpacing: 1 }}>{x.title.toUpperCase()}</strong>
            <span style={{ fontSize: 12, fontWeight: 600 }}>{x.nl}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" style={{ padding: 16, borderRadius: 12, background: AI.lilac, borderLeft: `5px solid ${a.color}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <strong style={{ fontSize: 16, color: AI.ink }}>{a.title}: {a.short}</strong>
        {a.detail.map((p) => <span key={p.slice(0, 16)} style={{ fontSize: 14, lineHeight: 1.6, color: AI.text }}>{p}</span>)}
        {a.sources ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 8 }}>
            {a.sources.map(([t, d]) => (
              <div key={t} style={{ padding: 10, borderRadius: 10, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 3 }}>
                <strong style={{ fontSize: 13, color: AI.ink }}>{t}</strong>
                <span style={{ fontSize: 12, lineHeight: 1.45, color: AI.text }}>{d}</span>
              </div>
            ))}
          </div>
        ) : null}
        {a.examples ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: a.color }}>Voorbeelden</span>
            {a.examples.map((x) => <span key={x} style={{ display: 'flex', gap: 8, fontSize: 14, color: AI.text }}><span aria-hidden="true" style={{ color: a.color, fontWeight: 800 }}>•</span>{x}</span>)}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Een voorbeeldweek: klik op een dag voor de uitleg. */
function Week() {
  const [day, setDay] = useState(0);
  const tag = (k) => k === 'all' ? ['align', 'sense', 'respond'] : k ? [k] : [];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 8 }}>
        {WEEK.map(([d, t, k], i) => (
          <button key={d} onClick={() => setDay(i)} aria-pressed={day === i}
            style={{ minHeight: 96, padding: 10, borderRadius: 12, border: `2px solid ${day === i ? AI.purple : '#E1E6EE'}`, background: day === i ? AI.lilac : '#FFFFFF', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <strong style={{ fontSize: 15, color: AI.ink }}>{d}</strong>
            <span style={{ fontSize: 12, lineHeight: 1.4, color: AI.text, fontWeight: 600 }}>{t}</span>
            <span style={{ display: 'flex', gap: 4, marginTop: 'auto' }}>
              {tag(k).length ? tag(k).map((x) => <span key={x} style={{ width: 12, height: 12, borderRadius: '50%', background: ASR_COLOR[x] }} title={x} />) : <span style={{ fontSize: 11, color: '#5A6478' }}>flow</span>}
            </span>
          </button>
        ))}
      </div>
      <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 14, lineHeight: 1.6, color: AI.deep }} aria-live="polite"><strong>{WEEK[day][1]}. </strong>{WEEK[day][3]}</span>
      <span style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        {ASR.map((a) => <span key={a.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: '50%', background: a.color }} />{a.title}</span>)}
      </span>
    </div>
  );
}

/** Pagina: AI-Native Teams (AI-Native EDSN). */
export default function AiTeams({ view }) {
  if (!view.page.isAITEAMS) return null;
  return (
    <>
      <Section id="wat-is-het" title="Wat is een AI-Native team?">
        {TEAM_WHAT.map((p) => <Lead key={p.slice(0, 20)}>{p}</Lead>)}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', borderRadius: 14, background: AI.deep, color: '#FFFFFF', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 30, whiteSpace: 'nowrap' }}>3–7</strong>
          <span style={{ flex: '1 1 300px', fontSize: 14, lineHeight: 1.6, color: '#E4DAF7' }}>{TEAM_SIZE}</span>
        </div>
        <Lead>{TEAM_BALANCE}</Lead>
        <TeamFlowFigure />
      </Section>

      <Section id="capabilities" title="Vier capabilities">
        <Lead>AI-Native teams werken niet met vaste rollen, maar met vier capabilities die ze samen inbrengen.</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          {CAPS.map((c) => <Card key={c.key} title={c.title} color={c.color}>{c.short}</Card>)}
        </div>
        {view.open && view.open.team ? <GoTo onClick={view.open.team}>Verdieping: Product · Builder(s) · Domain Expert</GoTo> : null}
      </Section>

      <Section id="align-sense-respond" title="Zo werkt een AI-Native team: align, sense, respond">
        <Lead>{ASR_INTRO}</Lead>
        <AsrPicker />
        <Lead>{ASR_FLOW}</Lead>
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 14, lineHeight: 1.6, color: AI.deep }}>{ASR_COMBINE}</span>
      </Section>

      <Section id="voorbeeldweek" title="Een voorbeeldweek">
        <Lead>Zo kan een week van een AI-Native team eruitzien. Klik op een dag.</Lead>
        <Week />
        <Lead>{WEEK_NOTE}</Lead>
      </Section>

      <Section id="outputs" title="Welke outputs maakt een AI-Native team?">
        <Lead>{OUTPUTS_INTRO}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
          {OUTPUTS.map(([t, s, c, d]) => <Card key={t} title={t} sub={s} color={c}>{d}</Card>)}
        </div>
        <TeamFlowFigure initial="value" />
        <span style={{ padding: '12px 16px', borderRadius: 12, background: AI.lilac, fontSize: 15, lineHeight: 1.6, color: AI.deep, fontWeight: 600 }}>{OUTPUTS_OVER}</span>
      </Section>

      <Section id="werk-organiseren" title="Backlog, Kanban en teamroadmap">
        <Lead>{TOOLS_NOTE}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
          {TOOLS.map(([t, d]) => <Card key={t} title={t}>{d}</Card>)}
        </div>
      </Section>

      <Section id="art-cadans" title="Hoe de ART-cadans de teamflow mogelijk maakt">
        <Lead>{CADENCE_INTRO}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {CADENCE_ALIGN.map(([t, d]) => <Card key={t} title={t} sub="Afstemmen" color={AI.deep}>{d}</Card>)}
        </div>
        <Lead>{CADENCE_SR_NOTE}</Lead>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CADENCE_SR.map((q, i) => (
            <div key={q} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 14px', borderRadius: 12, border: '1.5px solid #E1E6EE', background: '#FFFFFF' }}>
              <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: AI.purple, color: '#FFFFFF', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{i + 1}</span>
              <span style={{ fontSize: 14, color: AI.ink, fontWeight: 600 }}>{q}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="cultuur" title="Een mensgerichte AI-cultuur">
        <Lead>{CULTURE_INTRO}</Lead>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
          {CULTURE.map(([t, d], i) => <Card key={t} title={t} color={i % 2 ? AI.teal : AI.purple}>{d}</Card>)}
        </div>
        <Lead>Als elk AI-Native team deze normen voorleeft, versterkt de snelle adoptie van AI de unieke waarde van menselijke vindingrijkheid, in plaats van die te verkleinen.</Lead>
      </Section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#5A6478' }}>Bronnen</span>
        {TEAM_SOURCES.map((s) => <span key={s} style={{ fontSize: 12, color: '#5A6478' }}>{s}</span>)}
      </section>
    </>
  );
}
