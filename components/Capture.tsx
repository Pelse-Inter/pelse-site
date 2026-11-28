import dims from "@/app/captures-dimensions.json";

// ============================================================
// Une capture d'écran de l'application, dans son cadre.
//
// `width` et `height` sont TOUJOURS écrits : le navigateur réserve la place
// avant que l'image arrive, et la page ne saute pas sous le doigt de celui qui
// a commencé à lire.
//
// `srcset` propose deux largeurs pour les captures de bureau ; le navigateur
// prend celle qui convient à l'écran et à la connexion.
//
// Toutes viennent de la démonstration FICTIVE « Moreau Élec » (dépôt de
// l'app, scripts/demo) : aucune donnée de client réel.
// ============================================================
export type Nom = keyof typeof dims;

export function Capture({
  nom, alt, prioritaire = false, tailles,
}: {
  nom: Nom;
  alt: string;
  /** La première image visible : chargée tout de suite, pas en différé. */
  prioritaire?: boolean;
  /** Indication de la largeur d'affichage, pour que `srcset` choisisse juste. */
  tailles?: string;
}) {
  const d = dims[nom];
  const bureau = nom.startsWith("bureau-") || nom.startsWith("theme-");
  const largeurs = bureau ? [1600, 800] : [d.w];
  const src = `/captures/${nom}-${largeurs[0]}.webp`;
  const srcSet = largeurs.map((l) => `/captures/${nom}-${l}.webp ${l}w`).join(", ");
  // TOUCHER POUR AGRANDIR (01/10/2026) — « qu'on puisse cliquer sur les
  // images pour les voir en plus grand ». Un VRAI lien vers la grande
  // version : sans JavaScript, il l'ouvre telle quelle ; avec, la visionneuse
  // (components/Visionneuse.tsx) la montre par-dessus la page.
  return (
    <a className="agrandir" href={`/captures/${nom}-grand.webp`} data-agrandir=""
       data-largeur={d.gw} data-hauteur={d.gh} aria-label={`Agrandir : ${alt}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        srcSet={largeurs.length > 1 ? srcSet : undefined}
        sizes={tailles}
        width={d.w}
        height={d.h}
        alt={alt}
        loading={prioritaire ? "eager" : "lazy"}
        fetchPriority={prioritaire ? "high" : undefined}
        decoding={prioritaire ? "sync" : "async"}
      />
    </a>
  );
}

/** Un écran d'ordinateur. */
// AU TÉLÉPHONE, L'ÉCRAN DU TÉLÉPHONE (28/11/2026). Une capture d'ordinateur
// réduite à la largeur d'un téléphone devient illisible : une étape peut
// porter les deux, `seulBureau` sur l'une, `seulTelephone` sur l'autre. La
// cachée n'est pas téléchargée (chargement différé d'une image non affichée).
const quand = (seulBureau?: boolean, seulTelephone?: boolean) =>
  seulBureau ? " seul-bureau" : seulTelephone ? " seul-tel" : "";

export function Ecran({ nom, alt, prioritaire = false, tailles = "(max-width: 900px) 100vw, 700px", seulBureau, seulTelephone }: {
  nom: Nom; alt: string; prioritaire?: boolean; tailles?: string; seulBureau?: boolean; seulTelephone?: boolean;
}) {
  return <div className={"ecran" + quand(seulBureau, seulTelephone)}><Capture nom={nom} alt={alt} prioritaire={prioritaire} tailles={tailles} /></div>;
}

/** Un téléphone : cadre sombre, angles très arrondis. */
export function Telephone({ nom, alt, prioritaire = false, seulBureau, seulTelephone }: {
  nom: Nom; alt: string; prioritaire?: boolean; seulBureau?: boolean; seulTelephone?: boolean;
}) {
  return <div className={"tel" + quand(seulBureau, seulTelephone)}><Capture nom={nom} alt={alt} prioritaire={prioritaire} tailles="260px" /></div>;
}

/** Un document PDF produit par l'application (le haut de la feuille). */
export function Document({ nom, alt }: { nom: Nom; alt: string }) {
  return <div className="doc"><Capture nom={nom} alt={alt} tailles="400px" /></div>;
}
