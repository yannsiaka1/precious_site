import { useState } from "react";
import { albums } from "@/content/offerings";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal, STAGGER } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { ui } from "@/content/ui";

/**
 * Section « Réalisations » — quatre albums cliquables.
 *
 * Chaque carte ouvre la visionneuse plein écran (ui/Lightbox), qui gère la
 * navigation clavier et le piégeage du focus via <dialog>. Les albums et
 * leurs visuels sont définis dans `content/offerings.ts`.
 */

/**
 * Grille asymétrique : un grand album à gauche, deux petits à droite, un
 * large en dessous. Les quatre cases remplissent la grille sans trou.
 */
/**
 * Gabarit de la mosaïque, une entrée par album.
 *
 * La première tuile occupe quatre cases, les deux suivantes une seule, les
 * deux dernières une rangée à deux. Un album ajouté sans entrée ici
 * retomberait sur la taille simple — d'où la liste explicite.
 */
const layout = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:col-span-2",
  "sm:col-span-2",
];

export function Realisations() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = albums.find((album) => album.id === openId);

  return (
    <section
      id="realisations"
      className="page-x grain bg-cream py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[82rem]">
        <SectionHeader
          eyebrow={ui.realisations.surtitre}
          title={ui.realisations.titre}
        />

        <div className="mt-24 grid gap-4 sm:auto-rows-[15rem] sm:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-4">
          {albums.map((album, index) => {
            const cover = album.images[0];
            if (!cover) return null;

            return (
              <Reveal
                key={album.id}
                delay={index * STAGGER}
                className={cn("flex", layout[index])}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(album.id)}
                  aria-haspopup="dialog"
                  className="group relative w-full overflow-hidden text-left transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(23,50,31,0.22)]"
                >
                  <img
                    src={cover.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={820}
                    height={615}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="h-60 w-full object-cover object-center transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.05] sm:h-full"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-forest-deep/80 to-transparent to-60% transition-opacity duration-500 group-hover:from-forest-deep/90"
                  />
                  <span className="absolute inset-x-0 bottom-0 p-6 text-paper">
                    <span className="block font-display text-2xl">
                      {album.label}
                    </span>
                    <span className="mt-1 block text-paper/75">
                      {album.blurb}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-2 font-ui text-xs font-bold tracking-[0.16em] uppercase">
                      {ui.realisations.nombreVisuels(album.images.length)}
                      <svg
                        viewBox="0 0 16 16"
                        width="13"
                        height="13"
                        fill="none"
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <path
                          d="M2 8h11M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {open ? (
        <Lightbox
          title={open.label}
          images={open.images}
          onClose={() => setOpenId(null)}
        />
      ) : null}
    </section>
  );
}
