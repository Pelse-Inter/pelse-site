import type { Metadata } from "next";
import { CONTACT, INSCRIPTION } from "../../components/liens";

export const metadata: Metadata = {
  title: "Questions fréquentes — Pelse",
  description: "Tarif, essai, appareils, techniciens, données : des réponses courtes aux questions que l’on nous pose.",
  robots: { index: true, follow: true },
};

// ============================================================
// LA FAQ (29/09/2026). L'application y renvoie (lib/support.mjs, `faq`) :
// elle vit ici, hors de l'app, pour rester lisible même si l'app est en panne.
//
// ⚠ CHAQUE RÉPONSE EST VÉRIFIÉE DANS LE CODE DE L'APPLICATION, pas écrite de
// mémoire. Le jour où Stripe passe en réel (carte enregistrée à
// l'inscription), la réponse « L'essai » change le même jour que la page
// d'accueil — voir docs/avant-la-vente.md dans le dépôt de l'app.
//
// Pas de script : des <details> natifs, qui s'ouvrent au doigt et se lisent
// sans JavaScript.
// ============================================================

type QR = { q: string; r: React.ReactNode };

const THEMES: { titre: string; questions: QR[] }[] = [
  {
    titre: "Tarif et essai",
    questions: [
      { q: "Combien coûte Pelse ?",
        r: <>Il y a un seul tarif : 20 € HT par mois et par entreprise, tout compris, jusqu’à 10 utilisateurs. Il n’y a ni prix par technicien ni option payante. Votre équipe est plus nombreuse ? Écrivez-nous, nous vous proposerons une offre adaptée.</> },
      { q: "Comment se passe l’essai ?",
        r: <>Vous avez sept jours pour tout essayer. Votre carte est demandée à l’inscription, mais rien n’est prélevé avant la fin de l’essai. <a href={INSCRIPTION}>Créez votre compte</a> en une minute.</> },
      { q: "Et si Pelse ne me convient pas ?",
        r: <>Résiliez avant la fin des sept jours, depuis l’application : rien n’est prélevé. Vos données restent consultables et exportables pendant 30 jours, puis elles sont supprimées.</> },
      { q: "Suis-je engagé ?",
        r: <>Non. L’abonnement est sans engagement et se résilie en un clic depuis l’application.</> },
    ],
  },
  {
    titre: "Ce que fait Pelse",
    questions: [
      { q: "Pelse fait-il mes factures ?",
        r: <>Non, et c’est voulu. Pelse suit l’intervention depuis le dépannage jusqu’au moment où elle est « à facturer », pour que rien ne soit oublié en chemin. Vous gardez votre logiciel de facturation habituel : Pelse ne le remplace pas.</> },
      { q: "Et mes devis ?",
        r: <>Pelse assure le suivi commercial de vos devis : rendez-vous à prendre, devis à faire, envoyé, à relancer, accepté ou refusé. Il ne calcule aucun montant : le chiffrage reste dans votre logiciel de devis.</> },
      { q: "Je fais de la climatisation : le Cerfa 15497 est-il inclus ?",
        r: <>Oui, sans supplément. Si votre entreprise fait de la climatisation, le Cerfa 15497 se crée depuis l’intervention : le client, l’adresse et la date sont repris, et votre bloc « Opérateur » n’est saisi qu’une fois. L’assistant suit le formulaire officiel en cinq étapes, calcule l’équivalent CO₂ et la fréquence du contrôle d’étanchéité, recueille les signatures au doigt, puis vous envoyez le PDF au client par e-mail. Chaque fiche est classée et se télécharge à tout moment.</> },
      { q: "Puis-je reprendre mes clients depuis Excel ?",
        r: <>Oui. Vous importez votre fichier Excel, et un fichier d’exemple vous montre les colonnes attendues. Si vous importez de nouveau un fichier, les fiches existantes sont complétées et non créées en double.</> },
      { q: "Puis-je voir le planning dans mon agenda ?",
        r: <>Oui, grâce à un abonnement de calendrier (Google Agenda, Calendrier d’Apple, Outlook), en lecture seule : vous consultez le planning dans votre agenda et vous le modifiez dans Pelse.</> },
    ],
  },
  {
    titre: "L’équipe",
    questions: [
      { q: "Que voit un technicien ?",
        r: <>Il voit ses interventions, et seulement les siennes. Il peut lire la fiche du client et celle de l’immeuble où il se rend (téléphone du gardien, digicode, stationnement) sans appeler le bureau. Il ne voit ni les prix, ni les devis, ni le travail des autres techniciens.</> },
      { q: "Quels rôles puis-je attribuer ?",
        r: <>Il y en a quatre : dirigeant, secrétaire, chef d’équipe et technicien. Chacun voit ce qui le concerne. Le chef d’équipe prépare les chantiers et commande le matériel, sans avoir accès à la facturation.</> },
      { q: "Mes techniciens n’ont pas toujours de réseau.",
        r: <>Ce n’est pas un problème : sans réseau, le technicien consulte ses interventions et saisit son travail, son matériel et ses photos. Tout est envoyé dès que le téléphone retrouve une connexion.</> },
    ],
  },
  {
    titre: "Appareils",
    questions: [
      { q: "Sur quels appareils Pelse fonctionne-t-il ?",
        r: <>Sur ordinateur et sur téléphone, Android comme iPhone, depuis le navigateur. Sur téléphone, Pelse s’installe sur l’écran d’accueil comme une application : dans les réglages de l’équipe, un QR code permet à chaque technicien de l’installer.</> },
      { q: "Faut-il passer par l’App Store ou le Play Store ?",
        r: <>Non, pas pour l’instant : l’installation depuis le navigateur suffit, et l’application est la même.</> },
    ],
  },
  {
    titre: "Vos données",
    questions: [
      { q: "Où sont mes données ?",
        r: <>En Europe. La base de données est hébergée dans l’Union européenne et l’application est servie depuis Paris. Les entreprises sont séparées les unes des autres : aucune ne voit les données d’une autre.</> },
      { q: "Puis-je récupérer mes données ?",
        r: <>Oui, à tout moment. Dans Réglages ▸ Export des données, vous téléchargez un fichier ZIP contenant des tableaux lisibles dans Excel. Vos données vous appartiennent.</> },
    ],
  },
];

export default function Faq() {
  return (
    <main id="contenu" className="texte">
      <span className="cap cap--bleu">Questions</span>
      <h1>Questions fréquentes</h1>
      <p className="texte__sous">Des réponses courtes. Votre question n’y figure pas ? Écrivez-nous.</p>

      {THEMES.map((t) => (
        <section key={t.titre}>
          <h2>{t.titre}</h2>
          <div className="questions">
            {t.questions.map((x) => (
              <details key={x.q} className="faq__q">
                <summary>{x.q}</summary>
                <p>{x.r}</p>
              </details>
            ))}
          </div>
        </section>
      ))}

      <h2>Nous écrire</h2>
      <p className="texte__contact">
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a> Nous répondons sous 48 heures.
      </p>
    </main>
  );
}
