import type { Metadata } from "next";
import { Document, Ecran, Telephone, type Nom } from "@/components/Capture";
import { INSCRIPTION } from "@/components/liens";

export const metadata: Metadata = {
  title: "Découvrir l’application — Pelse",
  description: "Le tour de Pelse, écran par écran : l’accueil, le planning, les interventions, les devis, le téléphone du technicien, les rapports et le Cerfa.",
  alternates: { canonical: "/visite/" },
  openGraph: {
    title: "Découvrir Pelse, écran par écran",
    description: "Le logiciel de gestion d’interventions des petites entreprises d’électricité et de climatisation.",
    url: "/visite/",
  },
  robots: { index: true, follow: true },
};

// ============================================================
// LA VISITE — l'application, écran par écran (29/09/2026).
//
// Demandé par le dirigeant : « comment je peux la partager rapidement sans
// avoir à partager capture par capture ? ». Une page, un lien : pelse.fr/visite.
// Elle se lit au téléphone de haut en bas, et chaque écran dit en une phrase
// ce qu'il apporte.
//
// Toutes les captures viennent de la démonstration FICTIVE « Moreau Élec » :
// aucune donnée de client réel.
// ============================================================

type Planche = { nom: Nom; titre: string; texte: string; alt: string };

const BUREAU: Planche[] = [
  { nom: "bureau-accueil", titre: "L’accueil", alt: "L’accueil : aujourd’hui, demain, cette semaine, plus tard",
    texte: "Aujourd’hui, demain, cette semaine, plus tard : vous voyez d’un coup d’œil ce qui est prévu pour l’équipe. Une pastille par personne permet de n’afficher que ses interventions." },
  { nom: "bureau-planning", titre: "Le planning", alt: "Le planning de la semaine",
    texte: "Chaque intervention est à son heure, avec une couleur par technicien. Les devis et les SAV y ont aussi leur bloc, comme les congés et les réunions. Pour déplacer une intervention, il suffit de la faire glisser." },
  { nom: "bureau-interventions", titre: "Les interventions", alt: "La liste des interventions",
    texte: "Trois onglets : à faire, en cours, terminées. Les interventions sont rangées par date, la plus ancienne en haut, pour qu’un retard se voie tout de suite. Chaque ligne indique le client, l’adresse et le numéro." },
  { nom: "bureau-fiche", titre: "Une intervention", alt: "La fiche d’une intervention",
    texte: "Tout tient sur une page : le client, le travail à faire, le temps passé, le matériel, les photos et le rapport. Une frise montre où elle en est, de la prise de rendez-vous au travail terminé." },
  { nom: "bureau-devis", titre: "Les devis", alt: "La liste des devis",
    texte: "Du rendez-vous à l’acceptation, chaque devis a son étape, son responsable et son échéance. Trois onglets les séparent : en cours, acceptés, refusés. Un devis qui attend trop longtemps passe au rouge." },
  { nom: "bureau-sav", titre: "Le SAV", alt: "La liste des SAV",
    texte: "Vérification, attente du fournisseur, remplacement : chaque retour d’un client est suivi jusqu’au bout." },
  { nom: "bureau-immeuble", titre: "Les immeubles", alt: "La fiche d’un immeuble",
    texte: "Le digicode, l’étage, le stationnement, le gardien : tout ce que l’on cherche en arrivant est au même endroit." },
  { nom: "bureau-clients", titre: "Les clients", alt: "La liste des clients",
    texte: "Le répertoire indique, pour chaque client, ce qui est en cours et ce qui reste à facturer. Il s’importe depuis Excel." },
  { nom: "bureau-cerfa", titre: "Le Cerfa 15497", alt: "Une fiche Cerfa 15497",
    texte: "Pour la climatisation : la fiche se remplit à partir de l’intervention, sur le formulaire officiel, puis se signe." },
];

const TELEPHONE: Planche[] = [
  { nom: "tel-accueil", titre: "Le dirigeant", alt: "L’accueil au téléphone",
    texte: "La journée de chacun, heure par heure. Sous chaque intervention : Appeler, Itinéraire et, s’il y en a un, le bon. Les jours suivants sont affichés en dessous." },
  { nom: "tel-tech-liste", titre: "Le technicien", alt: "Les interventions du technicien",
    texte: "Il ne voit que ses interventions. D’un appui sur une carte, il ouvre la fiche, où il appelle le client ou lance l’itinéraire en un geste. Son téléphone le prévient quand une intervention lui est confiée ou déplacée." },
  { nom: "tel-tech-acces", titre: "Sur place", alt: "La fiche avec les codes d’accès",
    texte: "Il a le digicode et le numéro du gardien, sans appeler le bureau." },
  { nom: "tel-tech-encours", titre: "Le travail fait", alt: "Une intervention en cours",
    texte: "Il note le travail et le matériel, prend des photos et fait signer le client, même sans réseau." },
  { nom: "tel-cerfa", titre: "Le Cerfa", alt: "L’assistant Cerfa 15497 au téléphone",
    texte: "En climatisation, la fiche se remplit en cinq étapes. Le fluide et la charge suffisent : l’équivalent CO₂ et la fréquence du contrôle s’affichent tout seuls." },
];

export default function Visite() {
  return (
    <main id="contenu" className="main--fin">
      <section className="in visite-tete">
        <span className="cap cap--bleu">La visite</span>
        <h1>Pelse, écran par écran.</h1>
        <p>
          Voici ce que voient le bureau, le dirigeant et le technicien, sans retouche. Les données sont celles d’une
          entreprise de démonstration inventée. Touchez une capture pour l’agrandir.
        </p>
        <nav className="sommaire" aria-label="Aller à">
          <a className="cap cap--marine" href="#bureau">Au bureau</a>
          <a className="cap cap--ciel" href="#telephone">Au téléphone</a>
          <a className="cap cap--vert" href="#documents">Les documents</a>
          <a className="cap cap--gris" href="#themes">Les thèmes</a>
        </nav>
      </section>

      <section id="bureau" className="in vue">
        <span className="cap cap--marine">Au bureau</span>
        <h2>Sur l’ordinateur</h2>
        <p className="vue__intro">Le dirigeant, la secrétaire et le chef d’équipe voient toute l’activité, à commencer par ce qui demande une action.</p>
        <div className="planches">
          {BUREAU.map((p, i) => (
            <figure key={p.nom} className="planche" data-reveal>
              <Ecran nom={p.nom} alt={p.alt} prioritaire={i === 0} tailles="(max-width: 860px) 100vw, 570px" />
              <figcaption><b>{p.titre}.</b> {p.texte}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="telephone" className="in vue">
        <span className="cap cap--ciel">Au téléphone</span>
        <h2>Sur le téléphone</h2>
        <p className="vue__intro">
          C’est le même compte, sur le téléphone. Le technicien ne voit que ses interventions : ni les prix, ni les
          devis, ni le travail des autres. Pelse s’installe sur l’écran d’accueil, comme une application.
        </p>
        <div className="planches planches--tel">
          {TELEPHONE.map((p) => (
            <figure key={p.nom} className="planche" data-reveal>
              <Telephone nom={p.nom} alt={p.alt} />
              <figcaption><b>{p.titre}.</b> {p.texte}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="documents" className="in vue">
        <span className="cap cap--vert">Les documents</span>
        <h2>Ce que reçoit le client</h2>
        <p className="vue__intro">L’application les produit à la fin de l’intervention, sans que vous ayez à recopier quoi que ce soit.</p>
        <div className="planches planches--doc">
          <figure className="planche" data-reveal>
            <Document nom="doc-rapport" alt="Un rapport d’intervention en PDF" />
            <figcaption><b>Le rapport d’intervention.</b> Signé sur place, il part en PDF, à votre en-tête.</figcaption>
          </figure>
          <figure className="planche" data-reveal>
            <Document nom="doc-cerfa" alt="Le Cerfa 15497 rempli" />
            <figcaption><b>Le Cerfa 15497.</b> Le formulaire officiel, déjà rempli.</figcaption>
          </figure>
        </div>
      </section>

      <section id="themes" className="in vue">
        <span className="cap cap--gris">Les thèmes</span>
        <h2>Clair ou sombre</h2>
        <p className="vue__intro">L’application suit le réglage du téléphone, ou chacun choisit son thème.</p>
        <div className="planches">
          <figure className="planche" data-reveal>
            <Ecran nom="bureau-accueil" alt="L’accueil en clair" tailles="(max-width: 860px) 100vw, 570px" />
            <figcaption><b>Clair.</b> Un fond blanc, pour la journée.</figcaption>
          </figure>
          <figure className="planche" data-reveal>
            <Ecran nom="theme-sombre" alt="L’accueil en thème sombre" tailles="(max-width: 860px) 100vw, 570px" />
            <figcaption><b>Sombre.</b> Pour le soir, ou si vous le préférez.</figcaption>
          </figure>
        </div>
      </section>

      <section className="fin">
        <h2>Le plus simple est d’essayer.</h2>
        <p>Sept jours d’essai avec vos vraies interventions, sans rien payer.</p>
        <a className="btn" href={INSCRIPTION}>Essayer 7 jours gratuitement</a>
      </section>
    </main>
  );
}
