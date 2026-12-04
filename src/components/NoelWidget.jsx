import { useState } from 'react';
import { X } from 'lucide-react';
import { NOEL_HASH, NOEL_ACTIVE, SANTA_IMG } from '../data/noel.js';

export default function NoelWidget() {
  const [mini, setMini] = useState(false);
  if (!NOEL_ACTIVE) return null;

  const santa = encodeURI(SANTA_IMG);

  if (mini) {
    return (
      <button
        className="noel-widget-mini"
        type="button"
        aria-label="Afficher les Rituels de Noël"
        onClick={() => setMini(false)}
      >
        <img src={santa} alt="" />
      </button>
    );
  }

  return (
    <div className="noel-widget">
      <a className="noel-widget-btn" href={NOEL_HASH} aria-label="Voir les Rituels de Noël">
        <img src={santa} alt="" />
        <span className="noel-widget-label">Rituels de Noël</span>
      </a>
      <button
        className="noel-widget-close"
        type="button"
        aria-label="Réduire"
        onClick={() => setMini(true)}
      >
        <X size={12} />
      </button>
    </div>
  );
}
