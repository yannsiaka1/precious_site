import { useEffect, useId, useRef, useState } from "react";
import { ficheGoogle, testimonials } from "@/content/offerings";
import { site } from "@/content/site";
import { submitRequest, useFormStart } from "@/lib/submitRequest";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { MentionConsentement } from "@/components/ui/MentionConsentement";
import { fieldClass, labelClass, limits } from "@/components/ui/formStyles";
import { cn } from "@/lib/cn";
import { ui } from "@/content/ui";

/**
 * Section « Témoignages ».
 *
 * Un avis à la fois, en rotation automatique (DELAY), avec arrêt au survol,
 * au focus clavier et pendant la saisie d'un nouvel avis. Le bouton
 * « Laisser un avis » déplie ShareForm, qui passe par le même moteur d'envoi
 * que les formulaires de commande.
 *
 * ⚠️ Les avis affichés viennent de `content/offerings.ts` et sont encore des
 * textes de démonstration — voir l'avertissement sur place.
 */

/** Durée d'affichage d'un avis avant de passer au suivant, en millisecondes. */
const DELAY = 4500;

/** Formulaire d'avis : même moteur d'envoi que les autres formulaires. */
function ShareForm({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [outcome, setOutcome] = useState<"sent" | "handoff">("sent");
  const [error, setError] = useState("");
  const ids = useId();
  const startedAt = useFormStart();
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstField.current?.focus({ preventScroll: true });
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("website")) return;

    setStatus("sending");
    try {
      const result = await submitRequest({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: "",
        subject: ui.avis.formulaire.sujet,
        categorie: "temoignage",
        website: String(data.get("website") ?? ""),
        date: "",
        message: String(data.get("message") ?? ""),
        details: {
          [ui.avis.formulaire.detailOccasion]: String(data.get("occasion") ?? ""),
        },
        startedAt,
      });
      setOutcome(result);
      setStatus("done");
    } catch (cause) {
      // On remonte le motif exact renvoyé par le serveur : sans lui, la
      // personne ne sait pas quoi corriger.
      setError(
        cause instanceof Error && cause.message
          ? cause.message
          : ui.formulaire.echecCourt,
      );
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="mt-10 rounded-2xl bg-paper/80 p-8 text-center">
        <p className="font-display text-xl text-forest">
          {ui.avis.formulaire.merci}
        </p>
        <p className="mt-3 text-ink/70">
          {outcome === "sent"
            ? ui.avis.formulaire.recu
            : ui.avis.formulaire.messagerie}
        </p>
        <Button variant="red" className="mt-7" onClick={onClose}>
          {ui.formulaire.fermer}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-10 grid gap-5 rounded-2xl bg-paper/80 p-6 text-left sm:grid-cols-2 sm:p-9"
    >
      <p aria-hidden="true" className="hidden">
        <label>
          {ui.formulaire.piege}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <label htmlFor={`${ids}-name`} className={labelClass}>
        {ui.avis.formulaire.nom}
        <input
          ref={firstField}
          id={`${ids}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder={ui.avis.formulaire.nomExemple}
          className={fieldClass}
          {...limits.name}
        />
      </label>

      <label htmlFor={`${ids}-occasion`} className={labelClass}>
        {ui.avis.formulaire.occasion}
        <input
          id={`${ids}-occasion`}
          name="occasion"
          type="text"
          required
          placeholder={ui.avis.formulaire.occasionExemple}
          className={fieldClass}
          {...limits.text}
        />
      </label>

      <label
        htmlFor={`${ids}-email`}
        className={cn(labelClass, "sm:col-span-2")}
      >
        {ui.avis.formulaire.courriel}{" "}
        <span className="lowercase tracking-normal">
          {ui.avis.formulaire.courrielPrecision}
        </span>
        <input
          id={`${ids}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={ui.formulaire.courrielExemple}
          className={fieldClass}
          {...limits.email}
        />
      </label>

      <label
        htmlFor={`${ids}-message`}
        className={cn(labelClass, "sm:col-span-2")}
      >
        {ui.avis.formulaire.temoignage}
        <textarea
          id={`${ids}-message`}
          name="message"
          rows={4}
          required
          minLength={20}
          placeholder={ui.avis.formulaire.temoignageExemple}
          className={cn(fieldClass, "resize-y")}
          {...limits.message}
        />
      </label>

      {status === "error" ? (
        <p role="alert" className="text-sm text-[#a12d1c] sm:col-span-2">
          {error} {ui.formulaire.ecrireA}{" "}
          <a href={`mailto:${site.contact.email}`} className="underline">
            {site.contact.email}
          </a>
          .
        </p>
      ) : null}

      <div className="flex flex-wrap gap-4 sm:col-span-2">
        <Button type="submit" variant="red" disabled={status === "sending"}>
          {status === "sending" ? ui.formulaire.envoi : ui.avis.formulaire.envoyer}
        </Button>
        <Button type="button" variant="forest" onClick={onClose}>
          {ui.formulaire.annuler}
        </Button>
      </div>

      <MentionConsentement className="sm:col-span-2" />
    </form>
  );
}

/**
 * Bouton fléché, sur le modèle des flèches de chapitre de la section Maison :
 * même cercle, même tracé, pour que les deux carrousels se manipulent pareil.
 */
function Fleche({
  sens,
  onClick,
  className,
}: {
  sens: "precedent" | "suivant";
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={sens === "precedent" ? ui.avis.precedent : ui.avis.suivant}
      className={cn(
        "grid size-12 place-items-center rounded-full border border-ink/20 bg-blush transition-colors hover:border-ink hover:bg-ink hover:text-paper",
        className,
      )}
    >
      <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
        <path
          d={sens === "precedent" ? "M14 8H3m4-4L3 8l4 4" : "M2 8h11M9 4l4 4-4 4"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

/** Carrousel d'avis : défilement automatique, arrêt au survol et au focus. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sharing, setSharing] = useState(false);
  const current = testimonials[index] ?? testimonials[0]!;

  useEffect(() => {
    if (paused || sharing || testimonials.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      DELAY,
    );
    return () => window.clearInterval(timer);
  }, [paused, sharing]);

  /** Avance ou recule d'un avis, en bouclant aux deux bouts. */
  function go(pas: number) {
    setIndex((i) => (i + pas + testimonials.length) % testimonials.length);
  }

  return (
    <section
      id="temoignages"
      className="page-x bg-blush py-20 md:py-28 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto w-full max-w-[82rem]">
        <SectionHeader
          eyebrow={ui.avis.surtitre}
          title={ui.avis.titre}
        />

        <div className="relative mx-auto mt-24 max-w-[52rem]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -left-1 font-display text-[7rem] leading-none text-mango-soft select-none lg:-left-10"
          >
            &rdquo;
          </span>

          <p className="text-eyebrow text-center text-gold-ink">
            {ui.avis.accroche}
          </p>
          <p className="mt-2 text-center text-sm text-ink/70">
            {ui.avis.provenance}
          </p>

          {/* La note est donnée avec sa date et un lien vers la fiche : un
              chiffre que le visiteur peut vérifier lui-même, et qui ne se fait
              pas passer pour une mesure en direct. */}
          <p className="mt-4 text-center text-sm text-ink/70">
            <span aria-hidden="true" className="text-gold-ink">
              ★★★★★{" "}
            </span>
            {ui.avis.note(ficheGoogle.note, ficheGoogle.total)}{" "}
            <a
              href={ficheGoogle.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-block py-2 text-forest underline decoration-1 underline-offset-4 hover:text-brand-red"
            >
              {ui.avis.ficheGoogle}
            </a>
            {ui.avis.releve(ficheGoogle.releve)}
          </p>

          {/* Références vérifiables : le HCBE-Canada présente Precious comme
              partenaire boissons officiel sur son propre site. On y renvoie,
              plutôt que d'affirmer sans preuve. */}
          <p className="mx-auto mt-4 max-w-[62ch] text-center text-sm text-ink/70">
            {ui.avis.partenaires.avant}{" "}
            <a
              href="https://hcbe-canada.ca/communaute/evenements/"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-block py-2 text-forest underline decoration-1 underline-offset-4 hover:text-brand-red"
            >
              {ui.avis.partenaires.lien}
            </a>{" "}
            {ui.avis.partenaires.apres}
          </p>

          {/*
            Sur grand écran, les flèches encadrent l'avis, dans la marge que
            laisse la colonne de lecture. En dessous, il n'y a pas cette marge :
            elles passent sous l'avis, autour du compteur.
          */}
          <div className="relative">
            <Fleche
              sens="precedent"
              onClick={() => go(-1)}
              className="absolute top-1/2 -left-24 hidden -translate-y-1/2 lg:grid"
            />
            <Fleche
              sens="suivant"
              onClick={() => go(1)}
              className="absolute top-1/2 -right-24 hidden -translate-y-1/2 lg:grid"
            />
          <figure
            key={current.author}
            className="mt-8 animate-[fade_700ms_var(--ease-out-soft)_both]"
            aria-live="polite"
          >
            <blockquote className="text-center text-[clamp(1.2rem,1.9vw,1.7rem)] leading-[1.5] text-ink">
              {ui.avis.guillemets[0]}
              {current.quote}
              {ui.avis.guillemets[1]}
            </blockquote>

            <span
              aria-hidden="true"
              className="mx-auto mt-9 block h-px w-28 bg-ink/25"
            />

            <figcaption className="mt-6 text-center">
              <span className="block font-display text-lg tracking-wide text-forest">
                {current.author}
              </span>
              <span className="mt-1 block text-ink/75">{current.role}</span>
              {/* Sur la version anglaise, les avis sont traduits : on le dit,
                  pour qu'aucune phrase ne passe pour les mots exacts de son
                  auteur. La mention est vide en français. */}
              {ui.avis.traduit ? (
                <span className="mt-1 block text-sm text-ink/65">
                  {ui.avis.traduit}
                </span>
              ) : null}
              {/* Seuls les avis dont la plateforme d'origine comporte une note
                  en affichent une : en prêter une aux avis Facebook serait
                  l'inventer. */}
              {current.etoiles ? (
                <span className="mt-1 block text-gold-ink">
                  <span aria-hidden="true">
                    {"★".repeat(current.etoiles)}
                  </span>
                  <span className="sr-only">
                    {ui.avis.etoiles(current.etoiles)}
                  </span>
                </span>
              ) : null}
            </figcaption>
          </figure>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 lg:hidden">
            <Fleche sens="precedent" onClick={() => go(-1)} />
            <span className="font-ui text-xs font-bold tracking-[0.16em] text-ink/45">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </span>
            <Fleche sens="suivant" onClick={() => go(1)} />
          </div>

          {/* Zone tactile de 44 px autour de chaque pastille. */}
          <div className="mt-10 flex flex-wrap justify-center">
            {testimonials.map((item, position) => (
              <button
                key={item.author}
                type="button"
                onClick={() => setIndex(position)}
                aria-label={ui.avis.avisDe(item.author)}
                aria-current={position === index ? "true" : undefined}
                className="grid h-11 w-11 place-items-center"
              >
                <span
                  className={cn(
                    "block size-2.5 rounded-full border border-ink/40 transition-colors",
                    position === index ? "bg-ink/70" : "hover:bg-ink/20",
                  )}
                />
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            {sharing ? (
              <ShareForm onClose={() => setSharing(false)} />
            ) : (
              <>
                <p className="text-ink/70">{ui.avis.invitation}</p>
                <Button
                  variant="red"
                  className="mt-5"
                  onClick={() => setSharing(true)}
                  aria-expanded={sharing}
                >
                  {ui.avis.laisserAvis}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
