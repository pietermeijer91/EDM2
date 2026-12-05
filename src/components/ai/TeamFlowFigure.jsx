import { useState } from 'react';
import { AI } from './parts.jsx';

const TAN = '#B79A63';
const GREY = '#C9CED8';

function Person({ x, y, fill, label, dress = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-26" r="10" fill="#8A8F99" />
      <path d={dress ? 'M-16 6 L-12 -12 a12 10 0 0 1 24 0 L16 6Z' : 'M-17 6 v-10 a12 10 0 0 1 12 -10 h10 a12 10 0 0 1 12 10 v10Z'} fill={fill} />
      <text x="0" y="24" textAnchor="middle" fontSize="13" fontWeight="600" fill={AI.ink}>{label.split('\n').map((l, i) => <tspan key={l} x="0" dy={i ? 15 : 0}>{l}</tspan>)}</text>
    </g>
  );
}

function Robot({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-13" y="-36" width="26" height="20" rx="6" fill={AI.teal} />
      <circle cx="-5" cy="-26" r="3" fill="#FFFFFF" /><circle cx="5" cy="-26" r="3" fill="#FFFFFF" />
      <path d="M0 -36 v-6" stroke={AI.teal} strokeWidth="3" strokeLinecap="round" />
      <rect x="-10" y="-13" width="20" height="18" rx="4" fill={AI.teal} />
      <path d="M-14 -6 h-5 M14 -6 h5" stroke={AI.teal} strokeWidth="3" strokeLinecap="round" />
      <text x="0" y="24" textAnchor="middle" fontSize="13" fontWeight="600" fill={AI.ink}>AI</text>
    </g>
  );
}

function Pole({ x, top, dashed, planning, label }) {
  return (
    <g>
      <line x1={x} x2={x} y1={top} y2="200" stroke={TAN} strokeWidth={planning ? 4 : 3} strokeDasharray={dashed ? '8 7' : undefined} />
      <circle cx={x} cy={top} r={planning ? 16 : 12} fill="#F3EAD6" stroke={AI.deep} strokeWidth="2" />
      {planning
        ? <g><circle cx={x} cy={top} r="8" fill="none" stroke={TAN} strokeWidth="2.5" /><circle cx={x} cy={top} r="3" fill={TAN} /></g>
        : <path d={`M${x - 7} ${top} h3 l2 -5 l3 9 l2 -4 h4`} fill="none" stroke={AI.deep} strokeWidth="1.6" />}
      {label ? <text x={x + (planning ? 24 : 18)} y={top - 2} fontSize="13" fill={AI.ink}>{label.split('\n').map((l, i) => <tspan key={l} x={x + (planning ? 24 : 18)} dy={i ? 15 : 0}>{l}</tspan>)}</text> : null}
    </g>
  );
}

function Ring({ cx, label, color }) {
  return (
    <g>
      <circle cx={cx} cy="440" r="62" fill="none" stroke={color} strokeWidth="15" strokeDasharray="170 25" transform={`rotate(-60 ${cx} 440)`} />
      <text x={cx} y="445" textAnchor="middle" fontSize="15" fontWeight="800" fill={AI.ink}>{label}</text>
    </g>
  );
}

function OutputBox({ x, label, color }) {
  const w = label.length * 8.6 + 24;
  return (
    <g>
      <rect x={x} y="528" width={w} height="30" fill={color} />
      <text x={x + w / 2} y="548" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">{label}</text>
    </g>
  );
}

function Stop({ x, w = 70 }) {
  return (
    <g>
      <rect x={x} y="532" width={w} height="24" fill="none" stroke="#5A6478" strokeWidth="1.5" strokeDasharray="5 4" />
      <path d={`M${x + w - 10} 516 l7 0 l5 5 l0 7 l-5 5 l-7 0 l-5 -5 l0 -7z`} fill="#B5473F" />
      <text x={x + w - 6.5} y="528" textAnchor="middle" fontSize="6" fontWeight="800" fill="#FFFFFF">STOP</text>
    </g>
  );
}

/**
 * Plaat: flowgerichte AI-Native teams binnen de cadans van de AI-Native ART.
 * Twee standen: cadans en flow (alles), of van uitkomst via output naar waarde.
 */
export default function TeamFlowFigure({ initial = 'flow' }) {
  const [mode, setMode] = useState(initial);
  const dim = mode === 'value' ? 0.18 : 1;
  const tab = (k, label) => (
    <button key={k} onClick={() => setMode(k)} aria-pressed={mode === k}
      style={{ minHeight: 34, padding: '0 14px', borderRadius: 17, border: `1.5px solid ${mode === k ? AI.purple : '#D5DBE5'}`, background: mode === k ? AI.purple : '#FFFFFF', color: mode === k ? '#FFFFFF' : AI.ink, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 700 }}>
      {label}
    </button>
  );
  return (
    <figure style={{ margin: 0, padding: 18, borderRadius: 16, border: '1.5px solid #E1E6EE', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {tab('flow', 'Cadans en flow')}
        {tab('value', 'Van uitkomst via output naar waarde')}
      </div>
      <svg viewBox="0 0 1000 620" width="100%" role="img" aria-label={mode === 'value' ? 'Teamuitkomsten leiden via outputs in de AI Agent Pipeline tot klant- en bedrijfswaarde.' : 'Flowgerichte AI-Native teams binnen de cadans van de AI-Native ART.'} style={{ fontFamily: 'inherit' }}>
        <defs>
          <linearGradient id="tf-fan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3EAD6" stopOpacity=".9" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
          <linearGradient id="tf-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={AI.lilac} stopOpacity="0" /><stop offset=".15" stopColor={AI.lilacLine} /><stop offset=".85" stopColor={AI.lilacLine} /><stop offset="1" stopColor={AI.lilac} stopOpacity="0" /></linearGradient>
          <linearGradient id="tf-train" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={AI.lilac} /><stop offset="1" stopColor={AI.soft} /></linearGradient>
        </defs>

        {/* accolades */}
        {[[40, 200, 'Cadansgedreven', 130], [250, 570, 'Flowgedreven', 410]].map(([a, b, l, m]) => (
          <g key={l}>
            <path d={`M190 ${a} q-16 0 -16 16 v${(b - a) / 2 - 26} q0 10 -10 10 q10 0 10 10 v${(b - a) / 2 - 26} q0 16 16 16`} fill="none" stroke={GREY} strokeWidth="2" />
            <text x="150" y={m + 5} textAnchor="end" fontSize="14" fill={AI.ink}>{l}</text>
          </g>
        ))}

        {/* cadans van de ART */}
        <g opacity={dim} style={{ transition: 'opacity .3s' }}>
          <rect x="400" y="14" width="250" height="24" rx="12" fill="url(#tf-train)" />
          <text x="525" y="31" textAnchor="middle" fontSize="14" fontWeight="700" fill={AI.deep}>✦ AI-Native ART</text>
          <line x1="330" x2="500" y1="70" y2="70" stroke={GREY} strokeWidth="2" />
          <line x1="550" x2="740" y1="70" y2="70" stroke={GREY} strokeWidth="2" />
          <text x="525" y="76" textAnchor="middle" fontSize="18" fontWeight="800" fill={AI.ink}>PI</text>
          <line x1="230" x2="960" y1="200" y2="200" stroke="#D5DBE5" strokeWidth="5" />
          <Pole x={248} top={48} planning label={'PI Outcome\nPlanning'} />
          <Pole x={940} top={48} planning />
          <text x="915" y="46" textAnchor="end" fontSize="13" fill={AI.ink}><tspan x="915">PI Outcome</tspan><tspan x="915" dy="15">Planning</tspan></text>
          <Pole x={400} top={118} dashed label={'Sense & respond-\nevents'} />
          <Pole x={560} top={118} dashed />
          <Pole x={720} top={118} dashed />
          <Pole x={860} top={118} dashed />
          <text x="640" y="170" textAnchor="middle" fontSize="13" fill={AI.ink}>Iteraties</text>
          {/* uitvergroting naar het team */}
          <path d="M560 200 L290 350 L900 350 L720 200 Z" fill="url(#tf-fan)" />
          <line x1="560" y1="200" x2="300" y2="345" stroke={TAN} strokeWidth="2.5" strokeDasharray="10 7" />
          <line x1="720" y1="200" x2="890" y2="345" stroke={TAN} strokeWidth="2.5" strokeDasharray="10 7" />
          <text x="640" y="228" textAnchor="middle" fontSize="14" fontWeight="600" fill={AI.ink}>AI-Native team</text>
          <Person x={540} y={290} fill={AI.purple} label="Product" />
          <Person x={605} y={290} fill={AI.soft} label="Builder" />
          <Person x={672} y={290} fill="#7B6BB0" label={'Domain\nExpert'} dress />
          <Robot x={738} y={290} />
          <Ring cx={530} label="ALIGN" color="#2E6E6A" />
          <Ring cx={640} label="SENSE" color="#4C8C87" />
          <Ring cx={750} label="RESPOND" color="#6FA7A2" />
        </g>

        {/* uitkomst en waarde */}
        <g>
          <circle cx="290" cy="380" r="22" fill="none" stroke="#7FA6A3" strokeWidth="5" />
          <circle cx="290" cy="380" r="12" fill="none" stroke="#7FA6A3" strokeWidth="4" />
          <circle cx="290" cy="380" r="4" fill="#5E8C88" />
          <path d="M292 378 l26 -18 m-6 -6 l8 4 l2 8" stroke={AI.deep} strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="290" y="425" textAnchor="middle" fontSize="14" fill={AI.ink}><tspan x="290">Teamuitkomsten</tspan></text>
          <path d="M878 392 l22 -18 l14 10 l30 -26" fill="none" stroke="#9BBF3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M930 358 h14 v14" fill="none" stroke="#9BBF3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="910" y="425" textAnchor="middle" fontSize="14" fill={AI.ink}><tspan x="910">Klant- en</tspan><tspan x="910" dy="16">bedrijfswaarde</tspan></text>
        </g>

        {/* de weg van uitkomst via output naar waarde (alleen in die stand) */}
        <g opacity={mode === 'value' ? 1 : 0} style={{ transition: 'opacity .3s' }}>
          <path d="M290 440 C 290 500, 330 510, 360 515" fill="none" stroke={AI.purple} strokeWidth="3" strokeDasharray="7 6" />
          <path d="M880 515 C 910 505, 915 480, 912 455" fill="none" stroke={AI.purple} strokeWidth="3" strokeDasharray="7 6" />
          <path d="M904 462 l8 -10 l7 11" fill="none" stroke={AI.purple} strokeWidth="3" strokeLinecap="round" />
          <text x="640" y="482" textAnchor="middle" fontSize="15" fontWeight="700" fill={AI.purple}>Elke output brengt een teamuitkomst verder, op weg naar waarde</text>
        </g>

        {/* outputs in de pipeline */}
        <g>
          <rect x="230" y="530" width="730" height="44" fill="url(#tf-band)" />
          <OutputBox x={240} label="Features" color="#2F5F8A" />
          <OutputBox x={368} label="Enablers" color="#B5473F" />
          <Stop x={476} />
          <OutputBox x={578} label="Experimenten" color="#7B6BB0" />
          <Stop x={716} />
          <OutputBox x={818} label="Prototypes" color="#1F9E95" />
          {[340, 552, 792].map((x) => <path key={x} d={`M${x} 548 h16 m-6 -5 l6 5 l-6 5`} fill="none" stroke={AI.soft} strokeWidth="2" />)}
          <rect x="470" y="568" width="340" height="38" rx="19" fill={AI.purple} />
          <text x="640" y="592" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">AI Agent Pipeline</text>
        </g>
      </svg>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#5A6478' }}>
        <span>{mode === 'value'
          ? 'Teamuitkomsten leiden via outputs tot klant- en bedrijfswaarde. Wat geen waarde meer oplevert, stopt het team.'
          : 'Flowgerichte AI-Native teams binnen de cadans van de AI-Native ART. Wissel van stand met de knoppen.'}</span>
        <span>Naar AI-Native SAFe © Scaled Agile, Inc.</span>
      </figcaption>
    </figure>
  );
}
