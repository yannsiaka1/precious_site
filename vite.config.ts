import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin, type UserConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Le site existe en deux langues, construites séparément à partir du même
 * code : le français à la racine, l'anglais sous /en/.
 *
 * Pourquoi deux constructions plutôt qu'un routeur : chaque page ne transporte
 * que ses propres textes, aucune dépendance n'est ajoutée, et le mode « page
 * unique » prérendue reste celui que le site connaît déjà. La langue est
 * choisie par un alias : `@/content/…` pointe sur `src/content/` pour le
 * français, sur `src/content/en/` pour l'anglais. Les composants ne savent
 * pas dans quelle langue ils sont construits.
 */
export type Langue = "fr" | "en";

const racine = (chemin: string) =>
  fileURLToPath(new URL(chemin, import.meta.url));

/**
 * En-tête propre à chaque langue.
 *
 * index.html porte entre deux repères le titre, la description, les liens
 * de langue et les données structurées en français. Pour l'anglais, ce bloc
 * est remplacé par `src/content/en/tete.html` et la langue du document est
 * changée. Le reste de l'en-tête — icônes, polices, styles sans JavaScript —
 * est commun et n'existe qu'une fois.
 */
function teteAnglaise(): Plugin {
  return {
    name: "precious-tete-anglaise",
    transformIndexHtml(html) {
      const tete = readFileSync(racine("./src/content/en/tete.html"), "utf8");
      const remplace = html
        .replace('<html lang="fr-CA">', '<html lang="en-CA">')
        .replace(
          /<!-- tete:debut -->[\s\S]*<!-- tete:fin -->/,
          () => `<!-- tete:debut -->\n${tete}\n    <!-- tete:fin -->`,
        );
      // Un repère manquant laisserait passer l'en-tête français sans bruit :
      // mieux vaut un build qui échoue qu'une page anglaise titrée en français.
      if (remplace === html || !remplace.includes('lang="en-CA"')) {
        throw new Error(
          "index.html : repères tete:debut / tete:fin ou lang introuvables.",
        );
      }
      return remplace;
    },
  };
}

export function configurer(langue: Langue): UserConfig {
  const anglais = langue === "en";

  return {
    plugins: [react(), tailwindcss(), ...(anglais ? [teteAnglaise()] : [])],
    // La version anglaise est servie sous /en/ : ses scripts et sa feuille de
    // style y sont rangés. Les images et les polices, elles, restent à la
    // racine et sont partagées par les deux langues.
    base: anglais ? "/en/" : "/",
    // Le dossier public est déjà copié par la construction française ; le
    // recopier sous /en/ doublerait toutes les images.
    publicDir: anglais ? false : "public",
    resolve: {
      alias: [
        ...(anglais
          ? [
              {
                find: /^@\/content\/(.*)$/,
                replacement: `${racine("./src/content/en")}/$1`,
              },
            ]
          : []),
        { find: "@", replacement: racine("./src") },
      ],
    },
    build: {
      outDir: anglais ? "dist/en" : "dist",
      // La construction française vide déjà dist/ en entier. Vider dist/en
      // une seconde fois effacerait les pages statiques que la première y a
      // copiées depuis public/en/ — la politique de confidentialité anglaise.
      emptyOutDir: !anglais,
      // Le site est une page unique : on garde un seul bundle, plus simple à mettre en cache.
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          // PREVIEW=1 : tout le JavaScript dans un seul fichier, ce dont
          // scripts/make-preview.mjs a besoin pour produire un HTML autonome.
          ...(process.env["PREVIEW"] ? { inlineDynamicImports: true } : {}),
        },
      },
    },
  };
}

export default defineConfig(configurer("fr"));
