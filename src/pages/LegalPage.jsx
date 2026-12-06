import SEO from '../components/SEO.jsx';

export default function LegalPage() {
  return (
    <>
      <SEO
        title="Mentions Légales"
        description="Mentions légales de Mey Beauty, institut de beauté à Viry-Châtillon (91). Éditeur du site, hébergeur, propriété intellectuelle, médiation."
        keywords="mentions légales, Mey Beauty, SAS, Viry-Châtillon, conditions d'utilisation"
        url="https://meybeauty.fr/mentions-legales"
        noindex={true}
      />
      <main className="legal-page">
      <section className="page-hero-banner" aria-label="Mentions légales">
        <h1>Mentions légales</h1>
        <div className="breadcrumb">
          <a href="/">Accueil</a>
          <span>/</span>
          <span>Mentions légales</span>
        </div>
      </section>

      <section className="legal-content">
        <div className="legal-block">
          <h2>1. Éditeur du site</h2>
          <p>
            Le présent site internet est édité par <strong>MEY BEAUTY</strong>,
            société par actions simplifiée (SAS) au capital social de 1 000 €,
            immatriculée au Registre du Commerce et des Sociétés d’Évry
            sous le numéro 914 292 271 (SIRET siège : 914 292 271 00014).
            <br />Numéro de TVA intracommunautaire : FR65914292271.
            <br />Code APE : 9602B — Soins de beauté.
            <br />
            <br />Siège social : 14 Boulevard Gabriel Péri, 91170 Viry‑Châtillon, France.
            <br />Établissement : 6 Place des Martyrs de Châteaubriant, 91170 Viry‑Châtillon, France.
            <br />Téléphone : +33 7 49 22 68 01.
            <br />E‑mail : contact@meybeauty.fr.
          </p>
        </div>

        <div className="legal-block">
          <h2>2. Directrice de la publication</h2>
          <p>
            La directrice de la publication est <strong>Madame Mélanie Caldara</strong>,
            en sa qualité de Présidente de la société MEY BEAUTY.
          </p>
        </div>

        <div className="legal-block">
          <h2>3. Hébergement et nom de domaine</h2>
          <p>
            Le site est déployé et hébergé par <strong>Vercel Inc.</strong>,
            440 N Barranca Ave #4133, Covina, CA 91723, États‑Unis — site : vercel.com.
            <br />Le nom de domaine meybeauty.fr est enregistré auprès de <strong>Hostinger International Ltd</strong>
            (hostinger.fr).
            <br />Les données du site (produits, commandes, contenus) sont stockées par
            <strong> Google Firebase (Google Cloud)</strong>, dans le cadre de garanties conformes au RGPD.
          </p>
        </div>

        <div className="legal-block">
          <h2>4. Propriété intellectuelle</h2>
          <p>
            L’ensemble du site, sa structure générale, ainsi que les contenus (textes, images, photographies,
            vidéos, graphismes, logos, icônes, éléments sonores, bases de données, chartes et tout autre élément)
            sont protégés par le droit de la propriété intellectuelle et relèvent, selon les cas, de la propriété
            de l’Éditeur ou de tiers ayant autorisé l’Éditeur à les utiliser.
            <br />Toute reproduction, représentation, adaptation, modification, publication, transmission ou
            dénaturation, totale ou partielle, par quelque procédé que ce soit, sans l’autorisation écrite
            préalable de l’Éditeur est interdite, sauf exceptions légales.
            <br />Toute utilisation non autorisée est susceptible de constituer un acte de contrefaçon engageant
            la responsabilité civile et/ou pénale de son auteur.
          </p>
        </div>

        <div className="legal-block">
          <h2>5. Conditions d’accès et d’utilisation</h2>
          <p>
            L’accès au site est libre et gratuit, hors coûts d’accès à internet et de télécommunications.
            L’utilisateur s’engage à utiliser le site de manière loyale, à ne pas porter atteinte à son intégrité,
            à ne pas tenter d’accéder frauduleusement aux systèmes d’information et à ne pas perturber
            son fonctionnement.
            <br />L’Éditeur se réserve le droit de suspendre, limiter ou interrompre l’accès au site, notamment
            pour des opérations de maintenance, des mises à jour ou en cas d’événement hors contrôle.
          </p>
        </div>

        <div className="legal-block">
          <h2>6. Responsabilité</h2>
          <p>
            Les informations diffusées sur le site le sont à titre informatif et général. Malgré le soin apporté
            à leur mise à jour, l’Éditeur ne garantit pas l’exactitude, l’exhaustivité ou l’actualité permanente
            des contenus.
            <br />L’Éditeur ne saurait être tenu responsable des dommages directs ou indirects pouvant résulter
            de l’accès ou de l’utilisation du site, y compris en cas d’interruption, d’erreurs, d’indisponibilité,
            d’intrusion, de virus ou de tout autre problème technique.
            <br />Les conseils et contenus relatifs aux prestations (soins, bien‑être, beauté) ne remplacent pas un avis
            médical. En cas de doute, de pathologie, de grossesse, d’allergies ou de traitement, il convient de
            solliciter un professionnel de santé avant toute prestation.
          </p>
        </div>

        <div className="legal-block">
          <h2>7. Liens hypertextes</h2>
          <p>
            Le site peut contenir des liens vers des sites tiers (Planity, réseaux sociaux, prestataires de paiement).
            Ces liens sont fournis pour faciliter la navigation.
            L’Éditeur n’exerce aucun contrôle sur ces sites et ne peut être tenu responsable de leur contenu,
            de leurs pratiques ou de leur disponibilité.
            <br />La création de liens hypertextes vers le site est autorisée sous réserve qu’elle ne porte pas atteinte
            à l’image de l’Éditeur, qu’elle ne crée pas de confusion sur la source des contenus et qu’elle respecte
            la réglementation applicable.
          </p>
        </div>

        <div className="legal-block">
          <h2>8. Cookies et traceurs</h2>
          <p>
            Le site utilise le stockage local de votre navigateur et des traceurs pour assurer le fonctionnement
            du panier, de la liste de favoris et de vos préférences. Les traceurs non essentiels sont déposés
            uniquement avec votre consentement, recueilli via le bandeau affiché lors de votre première visite.
            <br />Vous pouvez modifier vos choix à tout moment depuis notre <a href="/politique-de-confidentialite">Politique de confidentialité</a>.
            Pour plus d’informations, consultez notre <a href="/politique-de-confidentialite">Politique de confidentialité</a>.
          </p>
        </div>

        <div className="legal-block">
          <h2>9. Données personnelles et RGPD</h2>
          <p>
            Les données personnelles collectées sur ce site sont traitées conformément au Règlement Général sur la
            Protection des Données (RGPD) et à la loi Informatique et Libertés modifiée. Vous disposez de
            droits d’accès, de rectification, d’effacement, de limitation, d’opposition, de portabilité et du droit
            de définir des directives relatives au sort de vos données après votre décès.
            <br />Pour exercer ces droits : contact@meybeauty.fr ou courrier à l’adresse du siège social,
            en joignant un justificatif d’identité.
            <br />Pour plus de détails, consultez notre <a href="/politique-de-confidentialite">Politique de confidentialité</a>.
          </p>
        </div>

        <div className="legal-block">
          <h2>10. Conditions de vente et paiement</h2>
          <p>
            Les produits vendus sur le site sont soumis à nos <a href="/cgv">Conditions Générales de Vente (CGV)</a>,
            consultables en ligne avant toute commande. Les prix sont indiqués en euros TTC.
            Les paiements sont sécurisés via Stripe et PayPal, conformément aux standards PCI‑DSS.
          </p>
        </div>

        <div className="legal-block">
          <h2>11. Livraison et rétractation</h2>
          <p>
            Les modalités de livraison sont détaillées dans nos <a href="/cgv">CGV</a>.
            Conformément aux articles L.221‑18 et suivants du Code de la consommation, le client dispose d’un
            droit de rétractation de 14 jours à compter de la réception des produits, sauf exceptions légales
            (produits descellés après livraison ne pouvant être renvoyés pour des raisons d’hygiène,
            prestations de soins déjà exécutées).
          </p>
        </div>

        <div className="legal-block">
          <h2>12. Médiation de la consommation</h2>
          <p>
            Conformément aux articles L.611‑1 et suivants du Code de la consommation, en cas de litige non résolu
            auprès de notre service client, le consommateur peut recourir gratuitement au médiateur :
            <br /><strong>CM2C</strong> — Centre de la Médiation de la Consommation de Conciliateurs de Justice,
            14 rue Saint Jean, 75017 Paris — site : <a href="https://www.cm2c.net" target="_blank" rel="noopener noreferrer">www.cm2c.net</a>.
          </p>
        </div>

        <div className="legal-block">
          <h2>13. Droit applicable et juridiction compétente</h2>
          <p>
            Les présentes mentions légales sont régies par le droit français.
            <br />En cas de litige, et à défaut de résolution amiable ou de médiation, les tribunaux français
            territorialement compétents seront saisis, sous réserve des règles impératives applicables
            au consommateur.
          </p>
        </div>

        <div className="legal-block">
          <h2>14. Mise à jour</h2>
          <p>
            Les présentes mentions légales ont été mises à jour le 6 décembre 2026.
            <br />L’Éditeur se réserve le droit de les modifier à tout moment. Les utilisateurs sont invités à les consulter
            régulièrement pour prendre connaissance des éventuelles modifications.
          </p>
        </div>

        <div className="legal-actions">
          <a className="btn-cta" href="/">Retour à l'accueil</a>
          <a className="btn-outline" href="/politique-de-confidentialite">Politique de confidentialité</a>
          <a className="btn-outline" href="/cgv">Conditions générales de vente</a>
        </div>
      </section>
    </main>
    </>
  );
}
