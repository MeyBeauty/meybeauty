export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div style={{ marginBottom: 16 }}>
            <a href="/" aria-label="Aller à l’accueil">
              <img src="/mey-beauty.png" alt="Mey Beauty" style={{ width: 150, height: 'auto' }} />
            </a>
          </div>
          <p className="footer-tagline">
            Votre expert beauté à Viry-Châtillon : soins personnalisés, produits LPG et moments de détente pour révéler votre éclat naturel avec élégance.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><a href="/">Accueil</a></li>
            <li><a href="/nos-instituts">Nos Instituts</a></li>
            <li><a href="/boutique">Boutique</a></li>
            <li><a href="/blog">Blog</a></li>
<li><a href="/evenements">Evènements</a></li>
            <li><a href="/a-propos">À Propos</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Coordonnées</h4>
          <ul>
            <li><a href="/contact">+33 7 49 22 68 01</a></li>
            <li><a href="/contact">contact@meybeauty.fr</a></li>
            <li>
              <a href="/contact">
                6 Place des Martyrs de Châteaubriant
                <br />91170 Viry‑Châtillon
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Horaires</h4>
          <ul>
            <li>Lundi · 9h30 – 19h</li>
            <li>Mardi · 9h30 – 19h</li>
            <li>Mercredi · 9h30 – 19h</li>
            <li>Jeudi · 9h30 – 19h</li>
            <li>Vendredi · 9h30 – 21h</li>
            <li>Samedi · 09h – 17h</li>
            <li>Dimanche · Fermé</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Légal</h4>
          <ul>
            <li><a href="/mentions-legales">Mentions Légales</a></li>
            <li><a href="/politique-de-confidentialite">Politique de Confidentialité</a></li>
            <li><a href="/cgv">Conditions Générales de Vente</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">© {new Date().getFullYear()} Mey Beauty. Tous droits réservés.</div>
        <div className="footer-legal">
          <a href="/mentions-legales">Mentions Légales</a>
          <a href="/politique-de-confidentialite">Politique de Confidentialité</a>
          <a href="/cgv">CGV</a>
        </div>
      </div>
    </footer>
  );
}
