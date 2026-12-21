import { defineConfig } from "vite";
import { configurer } from "./vite.config.ts";

/**
 * Construction de la version anglaise, servie sous /en/.
 * Tout le réglage est dans vite.config.ts : ce fichier ne fait que choisir
 * la langue, pour que les deux constructions ne puissent pas diverger.
 */
export default defineConfig(configurer("en"));
