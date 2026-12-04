import { useEffect, useMemo, useRef } from 'react';
import { Gift } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import { RITUELS, NOEL_PLANITY, SANTA_IMG } from '../data/noel.js';

function RitualVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={encodeURI(src)} muted loop playsInline preload="metadata" />;
}

export default function NoelPage() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 55 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1.5 + Math.random() * 4.5,
        dur: 8 + Math.random() * 10,
        delay: -Math.random() * 18,
        drift: (Math.random() - 0.5) * 120,
        op: 0.45 + Math.random() * 0.5,
        far: Math.random() < 0.35,
      })),
    []
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Les Rituels de Noël Mey Beauty',
    itemListElement: RITUELS.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Offer',
        name: `Rituel ${r.name}`,
        description: r.items.map((it) => it.label).join(', '),
        price: r.price,
        priceCurrency: 'EUR',
        url: NOEL_PLANITY,
      },
    })),
  };

  return (
    <>
      <SEO
        title="Rituels de Noël : soins visage, corps et cadeaux à Viry-Châtillon"
        description="Les Rituels de Noël Mey Beauty, édition limitée dès 95 €. Soin visage anti-âge, drainage, massage, avec crème LPG, bougie ou coffret offert. Institut à Viry-Châtillon (91)."
        keywords="rituel de noël, offre noël institut beauté, cadeau noël soin visage, coffret soin Viry-Châtillon, idée cadeau massage Essonne, soin LPG noël"
        url="https://meybeauty.fr/#rituels-de-noel-mey-beauty"
        structuredData={schema}
      />
      <main className="noelp" id="rituels-noel-page">
        <header className="noelp-hero">
          <div className="noelp-snow" aria-hidden="true">
            {flakes.map((f) => (
              <i
                key={f.id}
                className={f.far ? 'far' : ''}
                style={{
                  left: `${f.left}%`,
                  width: f.size,
                  height: f.size,
                  opacity: f.op,
                  animationDuration: `${f.dur}s`,
                  animationDelay: `${f.delay}s`,
                  '--drift': `${f.drift}px`,
                }}
              />
            ))}
          </div>
          <img className="noelp-santa" src={encodeURI(SANTA_IMG)} alt="Père Noël Mey Beauty" />
          <span className="noel-tag">Édition limitée</span>
          <h1 className="noel-title">
            Les Rituels de Noël
          </h1>
          <p className="noel-sub">
            Cinq rituels signés Mey Beauty, composés pour les fêtes. Chaque soin
            s'accompagne d'un cadeau à emporter, à s'offrir ou à offrir.
          </p>
        </header>

        <section className="noelp-rituals">
          {RITUELS.map((r) => {
            const soins = r.items.filter((it) => !it.gift);
            const gift = r.items.find((it) => it.gift);
            return (
              <article className="noelp-row" key={r.num}>
                <div className="noelp-media">
                  <RitualVideo src={r.video} />
                  <span className="noelp-badge">N° {r.num}</span>
                </div>
                <div className="noelp-info">
                  <span className="noelp-kicker">Rituel{r.duration ? ` · ${r.duration}` : ''}</span>
                  <h2 className="noelp-name">{r.name}</h2>
                  <ul className="noel-list">
                    {soins.map((it, i) => (
                      <li key={i}>{it.label}</li>
                    ))}
                  </ul>
                  {gift && (
                    <div className="noel-giftbox">
                      <Gift size={18} strokeWidth={1.4} />
                      <div>
                        <small>Cadeau offert</small>
                        {gift.label.replace(/ à emporter$/, '')}
                      </div>
                    </div>
                  )}
                  <div className="noelp-buy">
                    <span className="noelp-price">{r.price} €</span>
                    <a className="noel-cta noel-cta-dark" href={NOEL_PLANITY} target="_blank" rel="noreferrer">
                      Réserver ce rituel
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="noelp-end">
          <h2>Offrir un rituel</h2>
          <p>
            Une idée cadeau élégante pour Noël : contactez-nous pour offrir l'un de ces rituels
            à une personne que vous aimez.
          </p>
          <div className="noelp-end-actions">
            <a className="noel-cta noel-cta-dark" href={NOEL_PLANITY} target="_blank" rel="noreferrer">Réserver sur Planity</a>
            <a className="noel-cta noel-cta-line" href="#contact">Nous contacter</a>
          </div>
        </section>
      </main>
    </>
  );
}
