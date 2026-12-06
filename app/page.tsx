import Link from "next/link";
import { Document, Ecran, Telephone } from "@/components/Capture";
import { INSCRIPTION } from "@/components/liens";

// ============================================================
// Page d'accueil — refonte du 29/09/2026.
//
// Direction retenue par le dirigeant : « feuilles blanches » (le site
// ressemble à l'application), et les fonctionnalités racontées comme le
// PARCOURS D'UNE INTERVENTION, étape par étape, avec les couleurs que ces
// étapes portent dans l'app (à traiter orange, planifié marine, en cours ciel,
// terminée vert, à facturer gris).
//
// Chaque phrase dit ce que fait l'application AUJOURD'HUI — rien d'annoncé.
// Les boutons sont des liens : ils s'ouvrent dans un onglet, se copient, et
// marchent sans script.
// ============================================================
export default function Accueil() {
  return (
    <main id="contenu" className="main--fin">
      {/* ---------- Accroche ---------- */}
      <section className="in accroche">
        <span className="cap cap--bleu">Électricité · climatisation</span>
        <h1>La gestion d’interventions qui n’oublie rien.</h1>
        <p className="accroche__sous">
          Pelse organise les interventions, le planning et le travail sur le terrain des petites entreprises
          d’électricité et de climatisation.<span className="accroche__plus"> Vous voyez d’un coup d’œil qui fait quoi cette semaine, ce qui a pris
          du retard et ce qui reste à facturer, au bureau comme sur le chantier.</span>
        </p>
        <div className="accroche__actions">
          <a className="btn btn--plein" href={INSCRIPTION}>Essayer 7 jours gratuitement</a>
          <Link className="btn btn--doux" href="/visite/">Découvrir l’application</Link>
        </div>
        <p className="accroche__mention"><span>Sans engagement</span> · <span>0 € pendant 7 jours</span> · <span>Jusqu’à 10 utilisateurs</span></p>
        <div className="vitrine" data-reveal>
          <Ecran nom="bureau-accueil" prioritaire tailles="(max-width: 1180px) 100vw, 1120px"
                 alt="L’accueil de Pelse sur ordinateur : aujourd’hui, demain, cette semaine, plus tard" />
          <Telephone nom="tel-accueil" alt="L’accueil de Pelse au téléphone : la journée de l’équipe, jour par jour" />
        </div>
      </section>

      {/* ---------- Le problème ---------- */}
      <section className="in section" data-reveal>
        <span className="cap cap--rouge">En retard <b>3</b></span>
        <h2>Vous connaissez sûrement ces trois situations.</h2>
        <div className="feuilles">
          <div className="feuille">
            <span className="cap cap--jaune">À planifier</span>
            <h3>Le dépannage noté sur un coin de bureau</h3>
            <p>On le retrouve trois semaines plus tard, quand le client rappelle. Entre-temps, personne ne savait qu’il fallait y aller.</p>
          </div>
          <div className="feuille">
            <span className="cap cap--jaune">À commander</span>
            <h3>Le matériel que personne n’a commandé</h3>
            <p>Le chantier démarre lundi et le tableau électrique n’est pas arrivé. C’est une journée perdue, et un client qui attend.</p>
          </div>
          <div className="feuille">
            <span className="cap cap--ciel">Sur place</span>
            <h3>« Quel est le code de la porte ? »</h3>
            <p>Le technicien est devant l’immeuble. Il appelle le bureau, qui doit chercher. Tout le monde perd dix minutes.</p>
          </div>
        </div>
      </section>

      {/* ---------- Le parcours d'une intervention ---------- */}
      <section id="parcours" className="in section">
        <span className="cap cap--marine">Le parcours</span>
        <h2>Pelse suit chaque intervention, de l’appel du client au travail terminé.</h2>
        <p className="section__intro">
          Il y a cinq étapes. À chacune, l’application vous montre ce que vous avez à faire. La couleur est rare :
          quand elle apparaît, c’est qu’une action vous attend.
        </p>
        <div className="rail" aria-hidden="true">
          <span className="cap cap--jaune">À planifier</span><span className="fl" />
          <span className="cap cap--planifiee">Planifiée</span><span className="fl" />
          <span className="cap cap--sarcelle">En cours</span><span className="fl" />
          <span className="cap cap--vert">Terminée ✓</span><span className="fl" />
          <span className="cap cap--gris">À facturer</span>
        </div>

        <div className="etape" data-reveal>
          <div className="etape__txt">
            <span className="cap cap--jaune">À planifier</span><span className="etape__num">1 / 5</span>
            <h3>Aucun dépannage ne reste sur un coin de bureau</h3>
            <p>Chaque appel devient une intervention. Tant qu’elle n’a pas de date, elle reste « à planifier », et elle passe au rouge si elle attend trop longtemps.</p>
            <p>La liste est rangée par date, la plus ancienne en haut : un retard se voit tout de suite.</p>
          </div>
          <Ecran nom="bureau-interventions" alt="La liste des interventions, rangée par date" seulBureau />
          <Telephone nom="tel-interventions" alt="La liste des interventions au téléphone, le client en titre" seulTelephone />
        </div>

        <div className="etape etape--inv" data-reveal>
          <div className="etape__txt">
            <span className="cap cap--planifiee">Planifiée</span><span className="etape__num">2 / 5</span>
            <h3>Vous savez qui fait quoi cette semaine, et où il reste de la place</h3>
            <p>Le planning place chaque intervention à son heure, avec une couleur par technicien. Les congés et les réunions y figurent aussi, et les chantiers s’étendent sur plusieurs jours.</p>
            <p>Vous pouvez aussi afficher ce planning dans votre agenda habituel, en lecture seule.</p>
          </div>
          <Ecran nom="bureau-planning" alt="Le planning de la semaine, une couleur par technicien" seulBureau />
          <Telephone nom="tel-planning" alt="Le planning du jour au téléphone, heure par heure" seulTelephone />
        </div>

        <div className="etape" data-reveal>
          <div className="etape__txt">
            <span className="cap cap--sarcelle">En cours</span><span className="etape__num">3 / 5</span>
            <h3>Sur place, le technicien a tout sur son téléphone</h3>
            <p>Il y trouve sa journée, l’itinéraire, le digicode et le téléphone du gardien. Il note le travail réalisé et le matériel posé, prend des photos et fait signer le client, même sans réseau.</p>
            <p>Son téléphone le prévient quand une intervention lui est confiée ou déplacée. Il ne voit que ses interventions, et jamais les prix.</p>
          </div>
          <div className="etape__tels">
            <Telephone nom="tel-tech-liste" alt="La journée d’un technicien sur son téléphone" />
            <Telephone nom="tel-tech-acces" alt="La fiche d’intervention avec le digicode, l’étage et le stationnement" />
          </div>
        </div>

        <div className="etape etape--inv" data-reveal>
          <div className="etape__txt">
            <span className="cap cap--vert">Terminée ✓</span><span className="etape__num">4 / 5</span>
            <h3>Le rapport s’envoie en un geste, le Cerfa aussi</h3>
            <p>Signé sur place, le rapport d’intervention devient un PDF à votre en-tête, que vous envoyez au client en un geste. En climatisation, le Cerfa 15497 se remplit à partir de l’intervention (<a href="#cerfa">voir plus bas</a>).</p>
          </div>
          <div className="etape__docs">
            <Document nom="doc-rapport" alt="Un rapport d’intervention en PDF" />
            <Document nom="doc-cerfa" alt="Le Cerfa 15497 rempli par Pelse" />
          </div>
        </div>

        <div className="etape" data-reveal>
          <div className="etape__txt">
            <span className="cap cap--gris">À facturer</span><span className="etape__num">5 / 5</span>
            <h3>Aucune facture n’est oubliée</h3>
            <p>Une intervention terminée reste « à facturer » tant que la facture n’est pas faite : rien ne se perd entre le chantier et le bureau. Chaque devis a son responsable et son échéance, et celui qui attend trop longtemps passe au rouge.</p>
            <p>La pièce qui manque se note sur la fiche, puis vous la suivez : à acheter, achetée, posée.</p>
          </div>
          <Ecran nom="bureau-devis" alt="Les devis rangés par date, chacun avec son étape" seulBureau />
          <Telephone nom="tel-devis" alt="Les devis au téléphone, le client en titre" seulTelephone />
        </div>
      </section>

      {/* ---------- Le Cerfa 15497 (28/11/2026 : « j'aurais peut-être mis le
          Cerfa plus en avant ») ---------- */}
      <section id="cerfa" className="in section" data-reveal>
        <div className="cerfa">
          <div className="cerfa__txt">
            <span className="cap cap--ciel">Climatisation</span>
            <h2>Le Cerfa 15497, sans rien recopier.</h2>
            <p className="section__intro">
              Chaque intervention sur un équipement qui contient du fluide frigorigène doit avoir sa fiche
              d’intervention, le Cerfa 15497. Pelse vous guide en cinq étapes, dans l’ordre du formulaire officiel, et
              le remplit pour vous.
            </p>
            <ol className="cerfa__etapes" aria-label="Les cinq étapes">
              <li><b>1</b> Nature de l’opération</li>
              <li><b>2</b> Détenteur et lieu</li>
              <li><b>3</b> Équipement et fluide</li>
              <li><b>4</b> Résultat</li>
              <li><b>5</b> Signatures</li>
            </ol>
          </div>
          <div className="cerfa__docs">
            <Telephone nom="tel-cerfa" alt="L’assistant Cerfa au téléphone : 8 kg de R410A, soit 16,7 tonnes équivalent CO₂" />
            <Document nom="doc-cerfa" alt="Le Cerfa 15497 rempli par Pelse, sur le formulaire officiel" />
          </div>
        </div>

        <div className="feuilles feuilles--deux">
          <div className="feuille">
            <span className="cap cap--marine">Étape 1</span>
            <h3>La nature décide du reste</h3>
            <p>
              Assemblage, mise en service, maintenance, contrôle d’étanchéité, démantèlement… Vous en cochez une ou
              plusieurs, comme sur le papier. Pelse ne vous demande ensuite que les cases qui les concernent, et vous
              signale ce qui manque avant la signature, comme la quantité de fluide récupérée lors d’un démantèlement.
            </p>
          </div>
          <div className="feuille">
            <span className="cap cap--ciel">Étape 3</span>
            <h3>Pelse fait les calculs</h3>
            <p>
              Vous choisissez le fluide et la charge. L’équivalent CO₂ et la fréquence du contrôle d’étanchéité
              s’affichent tout seuls, selon le règlement européen sur les gaz fluorés : tous les 12, 6 ou 3 mois, deux
              fois moins souvent avec un détecteur de fuite. Pour le fluide récupéré, le bon contenant est indiqué.
            </p>
          </div>
          <div className="feuille">
            <span className="cap cap--jaune">Rien à ressaisir</span>
            <h3>Tout vient de l’intervention</h3>
            <p>
              Créé depuis l’intervention, le Cerfa reprend le client, l’adresse, la date et le technicien. Votre bloc
              « Opérateur » (raison sociale, SIRET, attestation de capacité, détecteur) est saisi une fois pour toutes.
              La numérotation continue la vôtre : à la première fiche, vous indiquez le numéro de départ.
            </p>
          </div>
          <div className="feuille">
            <span className="cap cap--vert">Étape 5 ✓</span>
            <h3>Signé, envoyé, classé</h3>
            <p>
              Le détenteur et l’opérateur signent au doigt, sur le téléphone. Le PDF officiel est prêt, et vous
              l’envoyez au client par e-mail en un geste. Tous vos Cerfa sont classés : vous les retrouvez par client
              ou par numéro, et vous pouvez les télécharger en PDF à tout moment.
            </p>
          </div>
        </div>
        <p className="cerfa__note">
          Le Cerfa est inclus dans l’abonnement. Il n’apparaît que si votre entreprise fait de la climatisation.
        </p>
      </section>

      {/* ---------- D'où vient Pelse ---------- */}
      <section className="in section" data-reveal>
        <div className="origine">
          <span className="cap cap--bleu">Fait sur le terrain</span>
          <h2>Conçu dans une entreprise d’électricité, utilisé tous les jours.</h2>
          <p>
            Pelse est né dans une entreprise d’électricité et de climatisation de la Drôme. Chaque écran a d’abord servi
            chez nous — aux dépannages du matin, sur les chantiers, au bureau le soir — avant d’arriver chez vous.
            Quand quelque chose nous gêne, nous le corrigeons : c’est aussi notre outil.
          </p>
        </div>
      </section>

      {/* ---------- Ce qu'on ne fait pas ---------- */}
      <section className="in section" data-reveal>
        <div className="pas-ca">
          <div>
            <span className="cap cap--gris">C’est voulu</span>
            <h2>Pelse ne fait ni devis chiffrés ni factures.</h2>
          </div>
          <p>
            Vous avez déjà un logiciel de facturation qui vous convient, et Pelse ne le remplace pas. Il s’occupe de
            tout ce qui se passe avant : le dépannage, le chantier, le travail sur le terrain et le suivi, jusqu’au
            moment de facturer, sans que rien ne soit oublié en chemin.
          </p>
        </div>
      </section>

      {/* ---------- Tarif ---------- */}
      <section id="tarif" className="in section" data-reveal>
        <span className="cap cap--vert">Tarif</span>
        <h2>Un seul tarif, tout compris.</h2>
        <p className="section__intro">Il n’y a ni version limitée, ni prix par technicien, ni option payante.</p>
        <div className="tarif">
          <div className="feuille">
            <h3 style={{ margin: 0 }}>Tout est inclus</h3>
            <ul className="liste">
              <li>Les interventions, le planning et la semaine de l’équipe</li>
              <li>L’application du technicien, même sans connexion</li>
              <li>Les clients, les immeubles et les codes d’accès</li>
              <li>Les devis, le SAV et le suivi des pièces à acheter</li>
              <li>Les rapports PDF signés et le Cerfa 15497</li>
              <li>L’import de vos clients depuis Excel</li>
            </ul>
          </div>
          <div className="feuille">
            <div className="tarif__prix">20 € <small>HT / mois</small></div>
            <p className="tarif__precision">Par entreprise, jusqu’à 10 utilisateurs. Une équipe plus grande ? Écrivez-nous.</p>
            <a className="btn btn--plein btn--bloc" href={INSCRIPTION}>Essayer 7 jours gratuitement</a>
            <p className="tarif__note">Sans engagement : vous résiliez en un clic depuis l’application.</p>
          </div>
        </div>
      </section>

      {/* ---------- Dernier appel ---------- */}
      <section className="fin" data-reveal>
        <h2>Essayez avec vos vraies interventions.</h2>
        <p>Vous avez sept jours, et rien n’est prélevé avant la fin. Si Pelse ne vous convient pas, vous résiliez en un clic.</p>
        <a className="btn" href={INSCRIPTION}>Essayer 7 jours gratuitement</a>
        <br />
        <Link className="fin__lien" href="/visite/">Ou commencez par faire le tour de l’application →</Link>
      </section>
    </main>
  );
}
