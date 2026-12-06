import SEO from '../components/SEO.jsx';

export default function PrivacyPage() {
  return (
    <>
      <SEO
        title="Politique de Confidentialité"
        description="Politique de confidentialité de Mey Beauty, institut à Viry-Châtillon (91). RGPD, données personnelles, cookies, vos droits et réclamation CNIL."
        keywords="politique confidentialité, RGPD, protection données, cookies, Mey Beauty, Viry-Châtillon"
        url="https://meybeauty.fr/politique-de-confidentialite"
        noindex={true}
      />
      <main className="legal-page">
      <section className="page-hero-banner" aria-label="Politique de confidentialité">
        <h1>Politique de confidentialité</h1>
        <div className="breadcrumb">
          <a href="/">Accueil</a>
          <span>/</span>
          <span>Confidentialité</span>
        </div>
      </section>

      <section className="legal-content">
        <div className="legal-block">
          <h2>1. Objet et périmètre</h2>
          <p>
            La présente politique de confidentialité décrit la manière dont <strong>MEY BEAUTY</strong>
            (ci‑après « nous ») collecte et traite des données à caractère personnel lorsque vous utilisez
            notre site internet, passez commande, réservez un soin ou nous contactez.
            <br />Nous nous engageons à traiter vos données conformément au Règlement (UE) 2016/679 du 27 avril 2016
            (« RGPD ») et à la loi n°78‑17 du 6 janvier 1978 modifiée (« Informatique et Libertés »).
          </p>
        </div>

        <div className="legal-block">
          <h2>2. Responsable de traitement et contact</h2>
          <p>
            Le responsable de traitement est <strong>MEY BEAUTY</strong>, SAS au capital de 1 000 €,
            immatriculée au RCS d’Évry sous le n° 914 292 271, représentée par sa Présidente,
            Madame Mélanie Caldara.
            <br />Siège social : 14 Boulevard Gabriel Péri, 91170 Viry‑Châtillon, France.
            <br />Institut : 6 Place des Martyrs de Châteaubriant, 91170 Viry‑Châtillon, France.
            <br />Téléphone : +33 7 49 22 68 01.
            <br />E‑mail : contact@meybeauty.fr.
            <br />
            <br />Compte tenu de sa taille, MEY BEAUTY n’a pas désigné de Délégué à la Protection des
            Données (DPO). Pour toute question relative à vos données ou pour exercer vos droits,
            écrivez à contact@meybeauty.fr. Nous répondons dans un délai maximum d’un mois
            à compter de la réception de votre demande.
          </p>
        </div>

        <div className="legal-block">
          <h2>3. Données collectées et catégories</h2>
          <p>
            <strong>3.1 Données d’identification et de contact</strong>
            <br />Nom, prénom, adresse e‑mail, numéro de téléphone, adresse postale (pour les livraisons).
            <br />
            <br /><strong>3.2 Données de navigation</strong>
            <br />Adresse IP, type et version de navigateur, système d’exploitation,
            parcours sur le site. Le site ne dépose pas de cookie de mesure d’audience tiers :
            vos préférences (panier, favoris) sont conservées dans le stockage local de votre navigateur.
            <br />
            <br /><strong>3.3 Données de transaction et paiement</strong>
            <br />Historique des commandes, montants, produits achetés, adresse de livraison.
            Les données de carte bancaire sont collectées et traitées directement par nos prestataires
            de paiement sécurisés (Stripe et PayPal) selon les normes PCI‑DSS. Nous ne stockons jamais
            les numéros complets de carte bancaire sur nos serveurs.
            <br />
            <br /><strong>3.4 Données de communication</strong>
            <br />Messages envoyés via le formulaire de contact, demandes de rendez‑vous,
            correspondances par e‑mail ou téléphone.
            <br />
            <br /><strong>3.5 Données liées aux soins</strong>
            <br />Informations que vous nous communiquez lors d’une prise de rendez‑vous ou d’un soin
            (préférences, allergies ou contre‑indications éventuelles). Ces informations peuvent relever
            des données de santé : elles ne sont traitées que pour l’exécution de la prestation demandée,
            avec votre consentement, et ne sont jamais utilisées à des fins commerciales.
          </p>
        </div>

        <div className="legal-block">
          <h2>4. Finalités et bases légales</h2>
          <p>
            <strong>4.1 Commandes et livraisons (Exécution du contrat)</strong>
            <br />Traitement des commandes, paiements, préparation et expédition des colis,
            gestion des retours et remboursements, service après‑vente.
            <br />
            <br /><strong>4.2 Relation client (Exécution du contrat / Intérêt légitime)</strong>
            <br />Réponses aux demandes de contact, organisation des rendez‑vous en institut,
            suivi des prestations.
            <br />
            <br /><strong>4.3 Réservations en ligne (Exécution du contrat)</strong>
            <br />Les réservations de soins s’effectuent via la plateforme Planity : les données
            saisies sur Planity relèvent de la politique de confidentialité de Planity.
            <br />
            <br /><strong>4.4 Obligations légales (Obligation légale)</strong>
            <br />Facturation, tenue comptable (conservation 10 ans), réponse aux réquisitions
            des autorités.
            <br />
            <br /><strong>4.5 Sécurité (Intérêt légitime)</strong>
            <br />Prévention de la fraude, sécurisation des transactions et des accès d’administration.
          </p>
        </div>

        <div className="legal-block">
          <h2>5. Destinataires et sous‑traitants</h2>
          <p>
            <strong>5.1 Destinataires internes</strong>
            <br />Vos données sont accessibles uniquement aux personnes habilitées de Mey Beauty,
            dans la limite de leurs attributions.
            <br />
            <br /><strong>5.2 Sous‑traitants et prestataires</strong>
            <br />- <strong>Hébergement du site :</strong> Vercel Inc. (États‑Unis)
            <br />- <strong>Nom de domaine :</strong> Hostinger (Lituanie / UE)
            <br />- <strong>Base de données et authentification :</strong> Google Firebase / Google Cloud (UE / États‑Unis)
            <br />- <strong>Paiement :</strong> Stripe et PayPal (certifiés PCI‑DSS niveau 1)
            <br />- <strong>Réservation des soins :</strong> Planity (France)
            <br />- <strong>Expédition des colis :</strong> Sendcloud (Pays‑Bas / UE)
            <br />- <strong>Hébergement d’images :</strong> Cloudinary (UE / États‑Unis)
            <br />- <strong>Polices de caractères :</strong> Google Fonts (Google LLC)
            <br />- <strong>Envoi d’e‑mails transactionnels :</strong> prestataire SMTP (confirmation de commande, suivi)
            <br />
            <br /><strong>5.3 Transferts hors Union européenne</strong>
            <br />Certains prestataires (Vercel, Google, Stripe, Cloudinary) peuvent traiter des données
            aux États‑Unis ou hors UE. Ces transferts sont encadrés par les Clauses Contractuelles Types
            de la Commission européenne ou le cadre de protection des données UE‑États‑Unis
            (EU‑US Data Privacy Framework).
            <br />
            <br /><strong>5.4 Autres destinataires</strong>
            <br />Nous ne vendons ni ne louons vos données. Elles ne sont communiquées à des tiers que :
            <br />- Si la loi l’exige (réquisition judiciaire, autorité administrative)
            <br />- En cas de fusion, acquisition ou cession d’actifs (vous en seriez informé)
          </p>
        </div>

        <div className="legal-block">
          <h2>6. Durées de conservation</h2>
          <p>
            <strong>6.1 Clients</strong>
            <br />- Données de commande et de facturation : 10 ans (obligation comptable et fiscale)
            <br />- Données de contact clients : durée de la relation + 3 ans à compter du dernier contact
            <br />
            <br /><strong>6.2 Prospects et demandes</strong>
            <br />- Demandes de contact sans suite : 3 ans à compter du dernier échange
            <br />
            <br /><strong>6.3 Données techniques</strong>
            <br />- Journaux de connexion et de sécurité : 12 mois
            <br />- Consentement aux traceurs : 13 mois
            <br />- Données locales de navigation (panier, favoris) : conservées sur votre appareil,
            supprimables à tout moment depuis votre navigateur
            <br />
            <br /><strong>6.4 Données de santé</strong>
            <br />- Informations de soin (allergies, contre‑indications) : durée nécessaire à la prestation,
            puis archivage limité à 5 ans
            <br />
            <br />À l’expiration de ces délais, les données sont supprimées ou anonymisées de manière irréversible.
          </p>
        </div>

        <div className="legal-block">
          <h2>7. Cookies et traceurs</h2>
          <p>
            <strong>7.1 Ce que nous utilisons réellement</strong>
            <br />- <em>Stockage nécessaire (exempté de consentement) :</em> panier, liste de favoris,
            préférences d’affichage, mémorisation de votre choix de cookies, session d’administration
            <br />- <em>Traceurs soumis à consentement :</em> aucun cookie d’analyse d’audience ni de
            publicité n’est déposé actuellement. Si cela évolue, votre consentement sera demandé
            préalablement.
            <br />
            <br /><strong>7.2 Gérer vos préférences</strong>
            <br />Lors de votre première visite, un bandeau vous permet d’accepter, de refuser ou de
            paramétrer les traceurs. Vous pouvez modifier votre choix à tout moment en cliquant sur <button type="button" className="inline-link-btn" onClick={() => window.dispatchEvent(new Event('open-cookie-preferences'))}>modifier mes choix cookies</button>, ou dans les paramètres de votre navigateur.
          </p>
        </div>

        <div className="legal-block">
          <h2>8. Sécurité des données</h2>
          <p>
            <strong>8.1 Mesures techniques</strong>
            <br />- Chiffrement SSL/TLS de toutes les connexions (HTTPS)
            <br />- Authentification de l’espace d’administration gérée par Firebase Auth (Google),
            sans stockage de mot de passe en clair
            <br />- Accès restreint à la liste d’adresses e‑mail autorisées
            <br />
            <br /><strong>8.2 Sécurité des paiements</strong>
            <br />Les transactions sont sécurisées par Stripe et PayPal, certifiés PCI‑DSS niveau 1.
            Les données de carte bancaire ne transitent pas par nos serveurs.
            <br />
            <br /><strong>8.3 Limites</strong>
            <br />Aucune transmission sur internet n’est totalement infaillible. En cas de violation
            de données susceptible d’engendrer un risque élevé pour vos droits, nous vous en informerons
            conformément aux articles 33 et 34 du RGPD.
          </p>
        </div>

        <div className="legal-block">
          <h2>9. Vos droits (RGPD)</h2>
          <p>
            <strong>9.1 Droit d’accès (art. 15)</strong> — obtenir la confirmation qu’un traitement existe
            et une copie de vos données.
            <br /><strong>9.2 Droit de rectification (art. 16)</strong> — faire corriger des données
            inexactes ou incomplètes.
            <br /><strong>9.3 Droit à l’effacement (art. 17)</strong> — demander la suppression de vos
            données, sauf obligations légales de conservation.
            <br /><strong>9.4 Droit à la limitation (art. 18)</strong> — demander le gel temporaire
            du traitement dans certains cas.
            <br /><strong>9.5 Droit à la portabilité (art. 20)</strong> — recevoir vos données dans un
            format structuré.
            <br /><strong>9.6 Droit d’opposition (art. 21)</strong> — vous opposer au traitement,
            notamment à des fins de prospection.
            <br /><strong>9.7 Décision automatisée (art. 22)</strong> — ne pas faire l’objet d’une
            décision fondée uniquement sur un traitement automatisé.
            <br /><strong>9.8 Retrait du consentement</strong> — retirable à tout moment pour les
            traitements fondés sur le consentement, sans affecter la licéité du traitement antérieur.
            <br /><strong>9.9 Directives post‑mortem (art. 40‑1 loi Informatique et Libertés)</strong> —
            définir des directives relatives à la conservation, à l’effacement et à la communication
            de vos données après votre décès.
            <br />
            <br /><strong>Exercice des droits :</strong> contact@meybeauty.fr ou courrier à l’adresse
            du siège social, en joignant un justificatif d’identité. Délai de réponse : 1 mois
            (prolongeable à 3 mois pour les demandes complexes).
            <br />
            <br /><strong>Réclamation :</strong> vous pouvez saisir la CNIL —
            <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer"> www.cnil.fr</a> —
            3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.
          </p>
        </div>

        <div className="legal-block">
          <h2>10. Informations complémentaires</h2>
          <p>
            <strong>10.1 Mineurs</strong>
            <br />Nos services et notre boutique ne s’adressent pas aux enfants de moins de 16 ans
            sans autorisation d’un titulaire de l’autorité parentale.
            <br />
            <br /><strong>10.2 Liens vers des tiers</strong>
            <br />Notre site renvoie vers Planity (réservation), Stripe et PayPal (paiement) et nos
            réseaux sociaux. Ces plateformes appliquent leurs propres politiques de confidentialité,
            que nous vous invitons à consulter.
          </p>
        </div>

        <div className="legal-block">
          <h2>11. Mise à jour</h2>
          <p>
            Dernière mise à jour : 6 décembre 2026 — version 2.1.
            <br />Nous pouvons modifier cette politique pour refléter des évolutions légales ou
            techniques. Les modifications importantes vous seront signalées sur le site.
            <br />
            <br />Pour toute question : contact@meybeauty.fr
          </p>
        </div>

        <div className="legal-actions">
          <a className="btn-cta" href="/">Retour à l'accueil</a>
          <a className="btn-outline" href="/mentions-legales">Mentions légales</a>
          <a className="btn-outline" href="/cgv">Conditions générales de vente</a>
        </div>
      </section>
    </main>
    </>
  );
}
