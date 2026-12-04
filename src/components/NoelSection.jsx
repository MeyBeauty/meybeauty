import { RITUELS, NOEL_HASH, NOEL_ACTIVE, SANTA_IMG } from '../data/noel.js';

export default function NoelSection() {
  if (!NOEL_ACTIVE) return null;
  return (
    <section className="noel-teaser" aria-label="Les Rituels de Noël">
      <div className="noel-teaser-inner">
        <div className="noel-teaser-text">
          <img className="noel-teaser-santa" src={encodeURI(SANTA_IMG)} alt="" />
          <span className="noel-tag">Édition limitée</span>
          <h2 className="noel-title">
            Les Rituels <br />de <em>Noël</em>
          </h2>
          <p className="noel-sub">
            Cinq rituels signés Mey Beauty, composés pour les fêtes. Chaque soin
            s'accompagne d'un cadeau à emporter, à s'offrir ou à offrir.
          </p>
          <a className="noel-cta noel-cta-dark" href={NOEL_HASH}>
            Découvrir les rituels
          </a>
        </div>

        <ul className="noel-teaser-list">
          {RITUELS.map((r) => (
            <li key={r.num}>
              <a href={NOEL_HASH}>
                <span className="noel-teaser-num">N° {r.num}</span>
                <span className="noel-teaser-name">{r.name}</span>
                <span className="noel-teaser-dots" aria-hidden="true" />
                <span className="noel-teaser-price">{r.price} €</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
