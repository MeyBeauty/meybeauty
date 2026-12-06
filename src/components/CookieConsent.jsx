import { useEffect, useState } from 'react';

const CONSENT_KEY = 'meybeauty-cookie-consent';

const CATEGORIES = [
  { key: 'necessary', label: 'Essentiels', locked: true, desc: 'Panier, favoris, sécurité et mémorisation de votre choix. Indispensables au site.' },
  { key: 'functional', label: 'Confort', desc: 'Retient vos préférences et vos recherches pour une navigation plus fluide.' },
  { key: 'analytics', label: 'Statistiques', desc: 'Mesure anonyme de la fréquentation. Aucun traceur de ce type n’est actif aujourd’hui.' },
  { key: 'marketing', label: 'Publicité', desc: 'Offres personnalisées. Aucun traceur de ce type n’est actif aujourd’hui.' },
];

const readConsent = () => {
  try { return JSON.parse(localStorage.getItem(CONSENT_KEY)); } catch { return null; }
};
const saveConsent = (c) => localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...c, necessary: true, date: new Date().toISOString() }));

function Cookie() {
  return (
    <svg className="ck-cookie" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="ckg" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#F3D9B4" />
          <stop offset="1" stopColor="#D9AE78" />
        </radialGradient>
      </defs>
      <path d="M60 8c-3 8 3 15 11 15 2 9 11 14 19 11 1 9 8 15 17 14 1 4 1 8 1 12 0 31-25 52-48 52S8 91 8 60 31 8 60 8z" fill="url(#ckg)" />
      <path d="M60 8c-3 8 3 15 11 15 2 9 11 14 19 11 1 9 8 15 17 14" fill="none" stroke="#C4975F" strokeWidth="1.5" opacity=".5" />
      {[[38,40,6],[62,56,5],[40,72,5.5],[78,78,5],[56,30,3.5],[84,52,3.5],[30,58,3],[64,92,3.5]].map(([x,y,r],i)=>(
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r*.82} fill="#6B4630" transform={`rotate(${i*37} ${x} ${y})`} />
      ))}
    </svg>
  );
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(() => !readConsent());
  const [prefs, setPrefs] = useState(false);
  const [choices, setChoices] = useState({ functional: true, analytics: false, marketing: false });

  useEffect(() => {
    const open = () => {
      const s = readConsent();
      if (s) setChoices({ functional: s.functional !== false, analytics: !!s.analytics, marketing: !!s.marketing });
      setPrefs(true);
      setVisible(true);
    };
    window.addEventListener('open-cookie-preferences', open);
    return () => window.removeEventListener('open-cookie-preferences', open);
  }, []);

  useEffect(() => {
    if (!prefs) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setPrefs(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [prefs]);

  const done = (c) => { saveConsent(c); setPrefs(false); setVisible(false); };
  const all = { functional: true, analytics: true, marketing: true };
  const none = { functional: false, analytics: false, marketing: false };

  if (!visible) return null;

  if (prefs) {
    return (
      <div className="ck-overlay" onClick={() => setPrefs(false)}>
        <div className="ck-sheet" role="dialog" aria-modal="true" aria-label="Préférences cookies" onClick={(e) => e.stopPropagation()}>
          <div className="ck-grab" />
          <div className="ck-sheet-head">
            <Cookie />
            <div>
              <h2>Vos préférences</h2>
              <p>Choisissez ce que vous acceptez. Modifiable à tout moment.</p>
            </div>
            <button type="button" className="ck-x" onClick={() => setPrefs(false)} aria-label="Fermer">×</button>
          </div>
          <div className="ck-list">
            {CATEGORIES.map((c) => (
              <div key={c.key} className="ck-row">
                <div className="ck-row-txt">
                  <strong>{c.label}</strong>
                  <span>{c.desc}</span>
                </div>
                {c.locked ? (
                  <em className="ck-on-tag">Actif</em>
                ) : (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={choices[c.key]}
                    aria-label={c.label}
                    className={`ck-switch${choices[c.key] ? ' on' : ''}`}
                    onClick={() => setChoices((x) => ({ ...x, [c.key]: !x[c.key] }))}
                  ><i /></button>
                )}
              </div>
            ))}
          </div>
          <div className="ck-sheet-actions">
            <button type="button" className="ck-btn ghost" onClick={() => done(none)}>Tout refuser</button>
            <button type="button" className="ck-btn soft" onClick={() => done(choices)}>Enregistrer</button>
            <button type="button" className="ck-btn solid" onClick={() => done(all)}>Tout accepter</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ck-card" role="dialog" aria-label="Cookies">
      <Cookie />
      <div className="ck-body">
        <h3>Un petit cookie&nbsp;?</h3>
        <p>
          Nous utilisons le strict nécessaire pour votre panier et vos favoris. Aucune publicité, aucun suivi tiers.
          <a href="/politique-de-confidentialite"> En savoir plus</a>
        </p>
        <div className="ck-actions">
          <button type="button" className="ck-btn ghost" onClick={() => done(none)}>Refuser</button>
          <button type="button" className="ck-btn solid" onClick={() => done(all)}>Accepter</button>
        </div>
        <button type="button" className="ck-custom" onClick={() => setPrefs(true)}>Personnaliser</button>
      </div>
    </div>
  );
}
