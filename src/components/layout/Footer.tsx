import { useState } from "react";
import { footerLinks, navigation, site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { submitRequest, useFormStart } from "@/lib/submitRequest";
import { Reveal, STAGGER } from "@/components/ui/Reveal";
import { ui } from "@/content/ui";

/**
 * Pied de page.
 *
 * Quatre colonnes : identité, navigation, coordonnées, prise de contact
 * rapide. Le champ courriel ne crée pas d'inscription à une infolettre : il
 * reporte l'adresse saisie dans le formulaire de contact, plus haut.
 */

interface FooterProps {
  /** Reprend l'adresse saisie ici et l'amène au formulaire de contact. */
  onQuickWrite: (email: string) => void;
}

/** États du mini-formulaire de rappel. */
type QuickStatus = "idle" | "sending" | "sent" | "handoff" | "error";

export function Footer({ onQuickWrite }: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<QuickStatus>("idle");
  const startedAt = useFormStart();
  const year = new Date().getFullYear();

  /**
   * Demande de rappel.
   *
   * L'adresse part immédiatement vers la boîte de Precious : la personne n'a
   * rien d'autre à faire. Si le service d'envoi n'est pas joignable, on la
   * conduit au formulaire complet plus haut plutôt que de perdre sa saisie.
   */
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = email.trim();
    setStatus("sending");

    try {
      const result = await submitRequest({
        name: ui.piedDePage.rappel.nom,
        email: address,
        phone: "",
        subject: ui.piedDePage.rappel.sujet,
        categorie: "rappel",
        date: "",
        message: ui.piedDePage.rappel.message,
        startedAt,
      });
      setStatus(result === "sent" ? "sent" : "handoff");
      setEmail("");
    } catch {
      setStatus("error");
      onQuickWrite(address);
    }
  }

  return (
    <footer className="grain page-x bg-leaf pt-20 pb-8 text-paper">
      <div className="mx-auto grid w-full max-w-[82rem] gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <Reveal>
          {/* Le logo plutôt que le seul nom écrit : il ferme la page sur la
              marque, comme l'en-tête l'ouvre. Mêmes dimensions déclarées que
              dans l'en-tête, pour que le navigateur réserve la place avant le
              chargement et que rien ne saute. Chargement différé : le pied de
              page est hors écran à l'arrivée. */}
          <a href="#accueil" aria-label={ui.piedDePage.hautDePage(site.name)}>
            <img
              src="/assets/logo.webp"
              alt={`${site.name} ${site.tagline}`}
              width={201}
              height={159}
              loading="lazy"
              decoding="async"
              sizes="112px"
              className="h-28 w-auto"
            />
          </a>
          <p className="mt-6 max-w-72 text-paper/85">{site.promise}</p>
          <SocialLinks className="mt-7" />
        </Reveal>

        <Reveal
          as="nav"
          delay={STAGGER}
          aria-label={ui.piedDePage.nomNavigation}
        >
          <p className="text-eyebrow font-bold text-mango">
            {ui.piedDePage.exploration}
          </p>
          <ul className="mt-3 grid gap-0.5">
            {[...navigation, ...footerLinks].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-block py-2 text-paper/90 hover:text-paper"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div>
          <p className="text-eyebrow font-bold text-mango">
            {ui.piedDePage.maison}
          </p>
          <ul className="mt-3 grid gap-0.5 text-paper/90">
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="inline-block py-2 hover:text-paper"
              >
                {site.contact.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                className="inline-block py-2 hover:text-paper"
              >
                {site.contact.phone}
              </a>
            </li>
            <li>{site.contact.area}</li>
            <li>{site.contact.availability}</li>
          </ul>
        </div>

        <div>
          <p className="text-eyebrow font-bold text-mango">
            {ui.piedDePage.projet}
          </p>
          <p className="mt-5 text-paper/85">{ui.piedDePage.projetTexte}</p>

          <form onSubmit={submit} className="mt-6">
            <label htmlFor="footer-email" className="sr-only">
              {ui.piedDePage.adresse}
            </label>
            <div className="flex items-center gap-3 border-b border-paper/55 focus-within:border-paper">
              <input
                id="footer-email"
                type="email"
                required
                maxLength={120}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={ui.formulaire.courrielExemple}
                className="min-w-0 flex-1 bg-transparent py-2.5 text-paper outline-none placeholder:text-paper/80"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                aria-label={ui.piedDePage.envoyerRappel}
                className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-paper/15 disabled:opacity-50"
              >
                <svg
                  viewBox="0 0 16 16"
                  width="15"
                  height="15"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8h11M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Retour d'état sous le champ : on ne laisse jamais la personne
                dans le doute sur ce qui s'est passé. */}
            <p
              aria-live="polite"
              className="mt-3 min-h-5 text-sm text-paper/85"
            >
              {status === "sending" && ui.piedDePage.envoi}
              {status === "sent" && ui.piedDePage.envoye}
              {status === "handoff" && ui.piedDePage.messagerie}
              {status === "error" && ui.piedDePage.echec}
            </p>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-16 flex w-full max-w-[82rem] flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-paper/20 pt-6 text-sm text-paper/80">
        <p>
          © {year} {site.name}. {ui.piedDePage.droits}
        </p>

        {/* La Loi 25 exige que la politique soit « facilement accessible ».
            Le bas de page est l'endroit où on la cherche, et c'est aussi là
            que Google va la lire pour rattacher le site à une entreprise
            identifiable. Lien ordinaire plutôt que composant : la page est un
            fichier statique hors de l'application React. */}
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={ui.langue.confidentialite}
            className="inline-block py-2 underline decoration-mango decoration-2 underline-offset-[6px] hover:text-paper"
          >
            {ui.piedDePage.confidentialite}
          </a>
          <a
            href={ui.langue.autre.href}
            hrefLang={ui.langue.autre.hreflang}
            lang={ui.langue.autre.lang}
            className="inline-block py-2 hover:text-paper"
          >
            {ui.langue.autre.nomAccessible}
          </a>
          <span>{ui.piedDePage.lieu}</span>
        </p>
      </div>
    </footer>
  );
}
