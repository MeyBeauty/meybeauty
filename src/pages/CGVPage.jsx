import SEO from '../components/SEO.jsx';

export default function CGVPage() {
  return (
    <>
      <SEO
        title="Conditions Générales de Vente"
        description="Conditions générales de vente de Mey Beauty, Viry-Châtillon (91). Commande, paiement, livraison, rétractation et garanties de la boutique en ligne."
        keywords="CGV, conditions générales de vente, Mey Beauty, rétractation, livraison"
        url="https://meybeauty.fr/cgv"
        noindex={true}
      />
      <main className="legal-page">
      <section className="page-hero-banner" aria-label="Conditions générales de vente">
        <h1>Conditions générales de vente</h1>
        <div className="breadcrumb">
          <a href="/">Accueil</a>
          <span>/</span>
          <span>CGV</span>
        </div>
      </section>

      <section className="legal-content">
        <div className="legal-block">
          <h2>1. Objet et champ d’application</h2>
          <p>
            Les présentes Conditions Générales de Vente (CGV) régissent les ventes de produits cosmétiques
            réalisées sur le site meybeauty.fr entre <strong>MEY BEAUTY</strong> (ci‑après « le Vendeur »)
            et toute personne physique non professionnelle (ci‑après « le Client »).
            <br />Toute commande implique l’acceptation pleine et entière des présentes CGV, accessibles
            en ligne avant la validation de la commande. Les réservations de prestations en institut
            s’effectuent via la plateforme Planity et relèvent de ses propres conditions.
          </p>
        </div>

        <div className="legal-block">
          <h2>2. Identification du vendeur</h2>
          <p>
            <strong>MEY BEAUTY</strong>, SAS au capital de 1 000 € — RCS Évry 914 292 271
            (SIRET siège : 914 292 271 00014) — TVA intracommunautaire FR65914292271.
            <br />Siège social : 14 Boulevard Gabriel Péri, 91170 Viry‑Châtillon, France.
            <br />Institut : 6 Place des Martyrs de Châteaubriant, 91170 Viry‑Châtillon, France.
            <br />Téléphone : +33 7 49 22 68 01 — E‑mail : contact@meybeauty.fr.
            <br />Directrice de la publication : Madame Mélanie Caldara, Présidente.
          </p>
        </div>

        <div className="legal-block">
          <h2>3. Produits</h2>
          <p>
            Le Vendeur propose des produits cosmétiques (soins visage et corps, gamme LPG,
            compléments et accessoires). Chaque produit fait l’objet d’une fiche descriptive
            (caractéristiques, contenance, prix). Les photographies sont présentées à titre indicatif
            et ne sont pas contractuelles.
            <br />Les offres sont valables dans la limite des stocks disponibles. En cas
            d’indisponibilité après commande, le Client en est informé et remboursé
            dans les meilleurs délais.
          </p>
        </div>

        <div className="legal-block">
          <h2>4. Prix</h2>
          <p>
            Les prix sont indiqués en euros, toutes taxes comprises (TTC), hors frais de livraison
            qui sont précisés avant la validation de la commande.
            <br />Le Vendeur se réserve le droit de modifier ses prix à tout moment ; les produits sont
            facturés sur la base des tarifs en vigueur au moment de la validation de la commande.
            <br />Les promotions affichées sont valables pendant la période indiquée et dans la limite
            des stocks disponibles.
          </p>
        </div>

        <div className="legal-block">
          <h2>5. Commande</h2>
          <p>
            Le Client sélectionne ses produits, renseigne ses coordonnées et son adresse de livraison,
            vérifie le récapitulatif puis procède au paiement. La commande est ferme et définitive
            à compter de la confirmation du paiement.
            <br />Un e‑mail de confirmation récapitulant la commande est adressé au Client.
            Le Vendeur se réserve le droit de refuser ou d’annuler toute commande anormale ou
            passée de mauvaise foi.
          </p>
        </div>

        <div className="legal-block">
          <h2>6. Paiement</h2>
          <p>
            Le paiement s’effectue en ligne, en une fois, par carte bancaire via <strong>Stripe</strong>
            ou via <strong>PayPal</strong>. Les transactions sont chiffrées et sécurisées conformément
            aux standards PCI‑DSS ; les données de carte ne transitent pas par les serveurs du Vendeur.
            <br />Le débit intervient au moment de la commande. En cas de refus du paiement par
            l’organisme bancaire, la commande est annulée.
          </p>
        </div>

        <div className="legal-block">
          <h2>7. Livraison</h2>
          <p>
            Les livraisons sont assurées via le prestataire <strong>Sendcloud</strong> et ses
            transporteurs partenaires, à domicile ou en point relais, en France métropolitaine.
            <br />Les délais de livraison sont indiqués lors de la commande à titre estimatif.
            Les frais de livraison sont précisés avant la validation ; la livraison peut être offerte
            à partir d’un seuil indiqué sur le site.
            <br />Un numéro de suivi est communiqué au Client par e‑mail. En cas de retard
            significatif ou de colis endommagé, le Client doit contacter le Vendeur
            à contact@meybeauty.fr dans les meilleurs délais, en conservant le colis
            et son emballage pour les éventuelles réserves auprès du transporteur.
          </p>
        </div>

        <div className="legal-block">
          <h2>8. Droit de rétractation</h2>
          <p>
            Conformément aux articles L.221‑18 et suivants du Code de la consommation, le Client
            dispose d’un délai de <strong>14 jours</strong> à compter de la réception des produits
            pour exercer son droit de rétractation, sans avoir à justifier de motif ni à payer
            de pénalité.
            <br /><strong>Exceptions :</strong> conformément à l’article L.221‑28 du Code de la
            consommation, le droit de rétractation ne s’applique pas aux produits descellés après
            livraison qui ne peuvent être renvoyés pour des raisons d’hygiène ou de protection
            de la santé, ni aux prestations de soins déjà pleinement exécutées.
            <br />Pour exercer ce droit, le Client peut utiliser le formulaire type de rétractation
            en fin de page ou adresser toute déclaration claire à contact@meybeauty.fr.
            <br />Les produits doivent être retournés complets, dans leur emballage d’origine,
            dans les 14 jours suivant la notification de la rétractation. Les frais de retour
            sont à la charge du Client. Le remboursement (prix des produits + frais de livraison
            standard) intervient dans les 14 jours suivant la réception du retour ou de la preuve
            d’expédition, par le même moyen de paiement.
          </p>
        </div>

        <div className="legal-block">
          <h2>9. Garanties légales</h2>
          <p>
            Le Vendeur reste tenu des défauts de conformité du bien au contrat dans les conditions
            des articles L.217‑3 et suivants du Code de la consommation (garantie légale de conformité,
            2 ans) et des vices cachés au sens des articles 1641 à 1649 du Code civil
            (garantie des vices cachés).
            <br />En cas de produit défectueux ou non conforme, le Client peut choisir entre la
            réparation, le remplacement ou le remboursement selon les conditions légales en vigueur.
          </p>
        </div>

        <div className="legal-block">
          <h2>10. Réclamations et médiation</h2>
          <p>
            Pour toute réclamation : contact@meybeauty.fr ou +33 7 49 22 68 01.
            <br />En cas de litige non résolu, le Client peut recourir gratuitement à la médiation
            de la consommation auprès de <strong>CM2C</strong> — Centre de la Médiation de la
            Consommation de Conciliateurs de Justice, 14 rue Saint Jean, 75017 Paris —
            <a href="https://www.cm2c.net" target="_blank" rel="noopener noreferrer"> www.cm2c.net</a>.
          </p>
        </div>

        <div className="legal-block">
          <h2>11. Données personnelles</h2>
          <p>
            Les données collectées lors de la commande sont traitées par MEY BEAUTY pour l’exécution
            du contrat et les obligations légales, conformément à notre
            <a href="/politique-de-confidentialite"> Politique de confidentialité</a>.
          </p>
        </div>

        <div className="legal-block">
          <h2>12. Propriété intellectuelle</h2>
          <p>
            Tous les éléments du site (textes, visuels, logos, marques) sont la propriété de
            MEY BEAUTY ou de ses partenaires. Toute reproduction sans autorisation est interdite.
          </p>
        </div>

        <div className="legal-block">
          <h2>13. Droit applicable</h2>
          <p>
            Les présentes CGV sont soumises au droit français. À défaut de résolution amiable
            ou de médiation, les tribunaux français compétents seront saisis, sous réserve des
            règles impératives applicables au consommateur.
          </p>
        </div>

        <div className="legal-block">
          <h2>Annexe — Formulaire type de rétractation</h2>
          <p>
            <em>(Veuillez compléter et renvoyer le présent formulaire uniquement si vous souhaitez
            vous rétracter du contrat.)</em>
            <br />
            <br />À l’attention de MEY BEAUTY — 6 Place des Martyrs de Châteaubriant,
            91170 Viry‑Châtillon — contact@meybeauty.fr :
            <br />
            <br />Je/Nous (*) vous notifie/notifions (*) par la présente ma/notre (*) rétractation
            du contrat portant sur la vente du/des bien(s) (*) ci‑dessous :
            <br />
            <br />Commandé le (*) : ……………………………………
            <br />Reçu le (*) : ……………………………………
            <br />Numéro de commande : ……………………………………
            <br />Nom du/des consommateur(s) : ……………………………………
            <br />Adresse du/des consommateur(s) : ……………………………………
            <br />
            <br />Signature du/des consommateur(s) (uniquement en cas de notification du présent
            formulaire sur papier) :
            <br />
            <br />Date : ……………………………………
            <br />
            <br /><em>(*) Rayez la mention inutile.</em>
          </p>
        </div>

        <div className="legal-actions">
          <a className="btn-cta" href="/boutique">Retour à la boutique</a>
          <a className="btn-outline" href="/mentions-legales">Mentions légales</a>
          <a className="btn-outline" href="/politique-de-confidentialite">Confidentialité</a>
        </div>
      </section>
    </main>
    </>
  );
}
