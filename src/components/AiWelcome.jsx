import { INTRO_WELCOME } from '../content/aiIntro.js';
import { AI, HumanAgent } from './ai/parts.jsx';

/** Welkomstvenster bij de eerste keer AI-Native EDSN. */
export default function AiWelcome({ view }) {
  const w = view.aiWelcome;
  if (!w || !w.on) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="ai-welcome-title" onClick={w.close}
      style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(20,12,40,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: 'min(520px, 100%)', borderRadius: 20, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 24px 60px rgba(20,12,40,0.35)', fontFamily: 'inherit' }}>
        <div style={{ padding: '22px 24px', background: `linear-gradient(120deg, ${AI.deep}, ${AI.purple} 70%, ${AI.teal})`, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 12 }}>
          <HumanAgent size={30} />
          <strong id="ai-welcome-title" style={{ fontSize: 22 }}>{INTRO_WELCOME.title}</strong>
        </div>
        <div style={{ padding: '20px 24px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 15, lineHeight: 1.65, color: AI.text }}>{INTRO_WELCOME.text}</span>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button onClick={w.intro} autoFocus style={{ minHeight: 42, padding: '0 18px', border: 0, borderRadius: 21, background: AI.purple, color: '#FFFFFF', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 800 }}>Lees de introductie</button>
            <button onClick={w.tour} style={{ minHeight: 42, padding: '0 18px', border: `1.5px solid ${AI.purple}`, borderRadius: 21, background: '#FFFFFF', color: AI.purple, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 800 }}>▶ Start rondleiding</button>
            <button onClick={w.close} style={{ minHeight: 42, padding: '0 12px', border: 0, background: 'none', color: '#5A6478', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, textDecoration: 'underline' }}>Zelf verkennen</button>
          </div>
        </div>
      </div>
    </div>
  );
}
