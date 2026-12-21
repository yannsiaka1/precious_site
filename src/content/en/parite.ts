/**
 * Contrôle de parité entre les contenus français et anglais.
 *
 * Ce fichier n'est importé nulle part : il n'existe que pour `tsc`. Chaque
 * ligne échoue si un export du contenu français manque en anglais. Les
 * valeurs elles-mêmes sont déjà typées sur le français dans chaque fichier
 * anglais ; ici, on s'assure qu'aucun export n'a été oublié.
 */
import type * as FrSite from "../site";
import type * as EnSite from "./site";
import type * as FrForms from "../forms";
import type * as EnForms from "./forms";
import type * as FrOfferings from "../offerings";
import type * as EnOfferings from "./offerings";
import type * as FrUi from "../ui";
import type * as EnUi from "./ui";

/** Vaut `true` si chaque clé de A existe dans B, sinon ne compile pas. */
type Couvre<A, B extends { [K in keyof A]: unknown }> = B extends unknown
  ? true
  : never;

export type PariteSite = Couvre<typeof FrSite, typeof EnSite>;
export type PariteForms = Couvre<typeof FrForms, typeof EnForms>;
export type PariteOfferings = Couvre<typeof FrOfferings, typeof EnOfferings>;
export type PariteUi = Couvre<typeof FrUi, typeof EnUi>;
