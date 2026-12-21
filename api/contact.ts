/**
 * Fonction serverless de réception des formulaires.
 *
 * Elle tourne sur Vercel, à l'adresse /api/contact, sur le même domaine que le
 * site. Le navigateur ne connaît donc ni l'adresse de destination ni la clé du
 * service d'envoi : les deux vivent dans les variables d'environnement Vercel.
 *
 * Variables attendues :
 *   RESEND_API_KEY  clé du compte Resend (obligatoire)
 *   CONTACT_TO      adresse qui reçoit les demandes
 *   CONTACT_FROM    expéditeur, ex. "Precious <site@votredomaine.com>"
 *
 * Sans RESEND_API_KEY, la fonction répond 501 et le site bascule sur la
 * messagerie du visiteur : aucune demande n'est perdue.
 */

export const config = { runtime: "edge" };

/** Charge utile attendue du formulaire. */
interface Payload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  date: string;
  message: string;
  details: Record<string, string>;
  /** Catégorie stable envoyée par le site (voir `categorieDe`). */
  categorie: string;
  /** Langue de la page d'où part la demande ; le français par défaut. */
  lang: Langue;
}

/** Bornes de longueur, identiques à celles annoncées au navigateur. */
const LIMITS: Record<string, number> = {
  name: 80,
  email: 120,
  phone: 25,
  subject: 80,
  date: 10,
  message: 1500,
};

/**
 * Délai minimal de remplissage, mesuré par le navigateur puis transmis.
 * En deçà, la saisie n'a pas pu être humaine.
 */
const MIN_FILL_MS = 1500;
/** Au-delà, la page est restée ouverte si longtemps qu'on préfère la recharger. */
const MAX_FILL_MS = 12 * 60 * 60 * 1000;

/**
 * Nombre d'envois tolérés par adresse IP sur la fenêtre.
 *
 * Volontairement large : les opérateurs mobiles partagent une même adresse IP
 * entre des milliers d'abonnés. Une limite serrée bloquerait de vrais clients.
 */
const RATE_LIMIT = 12;
const RATE_WINDOW_MS = 10 * 60 * 1000;

/**
 * Compteur de repli, en mémoire de l'instance.
 *
 * Une fonction sans serveur ne vit que quelques minutes et plusieurs instances
 * tournent en parallèle : ce compteur disparaît à chaque redémarrage et ignore
 * ce qu'ont vu les autres instances. Il gêne un envoi répété depuis le même
 * appareil, il ne constitue pas une limite.
 */
const hits = new Map<string, number[]>();

/**
 * Adresse et jeton d'un magasin Redis compatible Upstash.
 *
 * Vercel KV expose `KV_REST_API_URL` / `KV_REST_API_TOKEN` ; un magasin
 * Upstash créé directement expose `UPSTASH_REDIS_REST_URL` / `_TOKEN`. On
 * accepte les deux, sans dépendance supplémentaire : l'API est en HTTP, donc
 * `fetch` suffit, ce qui compte sur l'environnement Edge où le client Node
 * officiel ne fonctionne pas.
 *
 * Tant qu'aucune de ces variables n'est définie, le code se rabat sur le
 * compteur en mémoire et le site fonctionne exactement comme avant : brancher
 * un magasin KV ne demande donc aucune modification du code.
 */
const KV_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? "";
const KV_TOKEN =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? "";
const KV_ACTIF = Boolean(KV_URL && KV_TOKEN);

/**
 * Exécute une commande Redis via l'API REST.
 *
 * Retourne `null` dès que quelque chose se passe mal — réseau, jeton refusé,
 * réponse illisible. L'appelant traite ce `null` comme « je ne sais pas »,
 * jamais comme « quota dépassé » : une panne du magasin ne doit pas empêcher
 * un vrai client d'envoyer sa demande.
 */
async function kv(...commande: Array<string | number>): Promise<unknown | null> {
  try {
    const reponse = await fetch(KV_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commande),
      // Au-delà d'une seconde, mieux vaut laisser passer la demande que de
      // faire patienter la personne devant son formulaire.
      signal: AbortSignal.timeout(1000),
    });
    if (!reponse.ok) return null;
    const corps = (await reponse.json()) as { result?: unknown; error?: unknown };
    return corps.error ? null : (corps.result ?? null);
  } catch {
    return null;
  }
}

/**
 * Enregistre une tentative et indique si le quota est dépassé.
 *
 * Appelé seulement une fois la demande validée : une erreur de saisie ne doit
 * pas consommer le quota de la personne qui corrige et renvoie.
 *
 * Avec un magasin partagé, le compteur est un simple entier par adresse IP,
 * dont la durée de vie est fixée à la fenêtre. `INCR` est atomique, donc deux
 * instances qui comptent en même temps ne s'écrasent pas — c'est précisément
 * ce que le compteur en mémoire ne savait pas faire. L'expiration n'est posée
 * qu'au premier envoi de la fenêtre, pour que celle-ci soit glissante par
 * période et non repoussée à chaque tentative.
 */
async function rateLimited(ip: string): Promise<boolean> {
  if (KV_ACTIF) {
    const cle = `precious:contact:${ip}`;
    const compte = await kv("INCR", cle);
    if (typeof compte === "number") {
      if (compte === 1) await kv("PEXPIRE", cle, RATE_WINDOW_MS);
      return compte > RATE_LIMIT;
    }
    // Magasin injoignable : on retombe sur le compteur local plutôt que de
    // refuser la demande.
  }

  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

/** Nettoie une valeur : caractères de contrôle, chevrons, longueur. */
function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return (
    value
      // eslint-disable-next-line no-control-regex -- on retire justement les caractères de contrôle
      .replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, max)
  );
}

/** Contrôle de forme d'une adresse courriel. */
function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value);
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

/** Échappe le texte inséré dans le corps HTML du courriel. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Traduit un refus du service d'envoi en cause probable.
 * Les trois premiers cas couvrent la quasi-totalité des échecs rencontrés à
 * la mise en service.
 */
function diagnose(status: number, detail: string): string {
  const text = detail.toLowerCase();

  if (text.includes("testing emails") || text.includes("own email address")) {
    return (
      "Tant qu'aucun domaine n'est vérifié, Resend n'accepte d'envoyer que " +
      "vers l'adresse du titulaire du compte. CONTACT_TO doit correspondre " +
      "exactement à l'adresse d'inscription du compte Resend."
    );
  }
  if (text.includes("not verified") || text.includes("domain")) {
    return (
      "Le domaine de l'adresse d'expédition n'est pas vérifié dans Resend. " +
      "Garder CONTACT_FROM sur onboarding@resend.dev tant que le domaine " +
      "n'est pas en place."
    );
  }
  if (text.includes("sender") && text.includes("not valid")) {
    return (
      "L'adresse d'expédition n'est pas validée chez Brevo. Ajoutez-la dans " +
      "Senders & IP puis cliquez le lien de confirmation reçu par courriel."
    );
  }
  if (status === 401 || status === 403) {
    return "Clé d'API absente, incorrecte ou révoquée.";
  }
  if (status === 422) {
    return "Resend a rejeté un champ du courriel (from, to ou reply_to mal formé).";
  }
  if (status === 429) {
    return "Quota d'envoi Resend atteint.";
  }
  return `Refus non identifié du service d'envoi (HTTP ${status}).`;
}

/** Langues dans lesquelles un accusé de réception peut être rédigé. */
type Langue = "fr" | "en";

/** Nature d'une demande, indépendante de la langue du formulaire. */
type Categorie =
  | "temoignage"
  | "rappel"
  | "evenements"
  | "formation"
  | "jus"
  | "autre";

/**
 * Catégorie d'une demande.
 *
 * Le site envoie désormais une catégorie stable avec chaque formulaire. Faute
 * de catégorie — une page restée ouverte avant la mise en ligne de cette
 * version, par exemple —, on retombe sur l'ancienne lecture des mots du
 * sujet, en français, pour que rien ne change pour ces demandes-là.
 */
function categorieDe(payload: Payload): Categorie {
  switch (payload.categorie) {
    case "temoignage":
    case "rappel":
    case "evenements":
    case "formation":
    case "jus":
    case "autre":
      return payload.categorie;
    // Un guide se demande comme une formation, un donut se commande comme un
    // jus : l'accusé est le même.
    case "guide":
      return "formation";
    case "donuts":
      return "jus";
  }

  const sujet = payload.subject.toLowerCase();
  if (sujet.includes("témoignage")) return "temoignage";
  if (sujet.includes("rappel")) return "rappel";
  if (sujet.includes("événement") || sujet.includes("cocktail"))
    return "evenements";
  if (sujet.includes("formation") || sujet.includes("guide"))
    return "formation";
  if (sujet.includes("jus") || sujet.includes("donut")) return "jus";
  return "autre";
}

interface Modele {
  titre: string;
  objet: string;
  corps: string;
  /** Phrase d'annonce de la suite ; à défaut, celle de la langue. */
  suite?: string;
}

/**
 * Textes des accusés de réception, dans chaque langue.
 *
 * Le français reprend mot pour mot les textes en place jusqu'ici. L'anglais
 * en est la traduction relue ; toute modification de l'un doit être
 * reportée dans l'autre.
 */
const ACCUSES: Record<
  Langue,
  {
    modeles: Record<Categorie, Modele>;
    suite: string;
    signature: string;
    adresse: string;
    bonjour: (prenom: string) => string;
    bonjourSeul: string;
    recapitulatif: string;
    votreMessage: string;
    libelles: { nature: string; telephone: string; date: string };
  }
> = {
  fr: {
    suite: "Nous revenons vers vous très bientôt avec les prochaines étapes.",
    signature: "Precious — Chaque expérience est précieuse",
    adresse: "precious-jus.com",
    bonjour: (prenom) => `Bonjour ${prenom},`,
    bonjourSeul: "Bonjour,",
    recapitulatif: "Récapitulatif de votre demande",
    votreMessage: "Votre message",
    libelles: {
      nature: "Nature de la demande",
      telephone: "Téléphone",
      date: "Date souhaitée",
    },
    modeles: {
      temoignage: {
        titre: "Merci pour votre avis",
        objet: "Merci pour votre avis — Precious",
        corps:
          "Merci d'avoir pris le temps de partager votre expérience. Votre retour nous touche, et il nourrit tout ce que nous faisons.",
        suite:
          "Nous le lisons attentivement. S'il doit paraître sur notre site, nous vous en reparlerons avant.",
      },
      rappel: {
        titre: "Bienvenue chez Precious",
        objet: "Votre demande est bien reçue — Precious",
        corps:
          "Merci pour votre confiance. Votre demande de rappel a bien été reçue et sera traitée avec soin, passion et excellence.",
      },
      evenements: {
        titre: "Bienvenue chez Precious",
        objet: "Votre demande de devis est bien reçue — Precious",
        corps:
          "Merci pour votre confiance. Votre demande de devis a bien été reçue et sera étudiée avec soin, passion et excellence.",
        suite:
          "Nous revenons vers vous très bientôt avec une proposition : carte, quantités, déroulé et prix.",
      },
      formation: {
        titre: "Bienvenue chez Precious",
        objet: "Votre demande est bien reçue — Precious",
        corps:
          "Merci pour votre confiance. Votre demande a bien été reçue et sera traitée avec soin, passion et excellence.",
      },
      jus: {
        titre: "Bienvenue chez Precious",
        objet: "Votre commande est bien reçue — Precious",
        corps:
          "Merci pour votre confiance. Votre commande a bien été reçue et sera traitée avec soin, passion et excellence.",
      },
      // « Autre demande » et tout sujet non prévu : formulation neutre, qui ne
      // parle ni de commande ni de devis.
      autre: {
        titre: "Bienvenue chez Precious",
        objet: "Votre message est bien reçu — Precious",
        corps:
          "Merci pour votre confiance. Votre message a bien été reçu et sera traité avec soin, passion et excellence.",
      },
    },
  },
  en: {
    suite: "We'll get back to you very soon with the next steps.",
    signature: "Precious — Every experience is precious",
    adresse: "precious-jus.com/en/",
    bonjour: (prenom) => `Hello ${prenom},`,
    bonjourSeul: "Hello,",
    recapitulatif: "Summary of your request",
    votreMessage: "Your message",
    libelles: {
      nature: "Request",
      telephone: "Phone",
      date: "Preferred date",
    },
    modeles: {
      temoignage: {
        titre: "Thank you for your review",
        objet: "Thank you for your review — Precious",
        corps:
          "Thank you for taking the time to share your experience. Your feedback means a lot to us, and it inspires everything we do.",
        suite:
          "We read it carefully. If it is to appear on our website, we'll talk with you about it first.",
      },
      rappel: {
        titre: "Welcome to Precious",
        objet: "We've received your request — Precious",
        corps:
          "Thank you for your trust. Your callback request has been received and will be handled with care, passion and excellence.",
      },
      evenements: {
        titre: "Welcome to Precious",
        objet: "We've received your quote request — Precious",
        corps:
          "Thank you for your trust. Your quote request has been received and will be reviewed with care, passion and excellence.",
        suite:
          "We'll get back to you very soon with a proposal: menu, quantities, timeline and price.",
      },
      formation: {
        titre: "Welcome to Precious",
        objet: "We've received your request — Precious",
        corps:
          "Thank you for your trust. Your request has been received and will be handled with care, passion and excellence.",
      },
      jus: {
        titre: "Welcome to Precious",
        objet: "We've received your order — Precious",
        corps:
          "Thank you for your trust. Your order has been received and will be handled with care, passion and excellence.",
      },
      autre: {
        titre: "Welcome to Precious",
        objet: "We've received your message — Precious",
        corps:
          "Thank you for your trust. Your message has been received and will be handled with care, passion and excellence.",
      },
    },
  },
};

/**
 * Texte de l'accusé de réception, selon la nature de la demande.
 *
 * Toutes les variantes suivent le même modèle : une salutation de marque, la
 * confirmation de ce qui a été reçu, l'annonce de la suite, et la signature
 * « Chaque expérience est précieuse ». Seule la phrase centrale change, pour
 * qu'un accusé de commande ne parle pas comme un remerciement d'avis.
 *
 * Aucun délai chiffré n'est promis : « très bientôt » n'engage pas comme
 * « sous 24 heures », qu'il faudrait tenir à chaque fois.
 */
function accuseReception(payload: Payload): {
  subject: string;
  text: string;
  html: string;
} {
  const prenom = payload.name.split(/\s+/)[0] ?? "";
  const t = ACCUSES[payload.lang];
  const modele = t.modeles[categorieDe(payload)];
  const { titre, objet, corps } = modele;
  const suite = modele.suite ?? t.suite;

  // Récapitulatif discret : la personne retrouve ce qu'elle a écrit, ce qui
  // évite les envois en double quand on doute d'avoir bien validé.
  const recap: Array<[string, string]> = [
    [t.libelles.nature, payload.subject],
    [t.libelles.telephone, payload.phone],
    [t.libelles.date, payload.date],
    ...Object.entries(payload.details),
  ].filter(([, valeur]) => valeur) as Array<[string, string]>;

  const salutation = prenom ? t.bonjour(prenom) : t.bonjourSeul;

  const text = [
    titre,
    "",
    salutation,
    "",
    corps,
    "",
    suite,
    "",
    t.signature,
    `${t.adresse} · Montréal`,
    "",
    "—",
    `${t.recapitulatif} :`,
    ...recap.map(([label, valeur]) => `  ${label} : ${valeur}`),
    "",
    `${t.votreMessage} :`,
    payload.message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#17321f;line-height:1.65;max-width:540px">
      <h1 style="margin:0 0 22px;font-size:21px;font-weight:600;color:#0d5429">${escapeHtml(titre)}</h1>
      <p style="margin:0 0 16px">${escapeHtml(salutation)}</p>
      <p style="margin:0 0 16px">${escapeHtml(corps)}</p>
      <p style="margin:0 0 28px">${escapeHtml(suite)}</p>
      <p style="margin:0 0 4px;font-size:15px;color:#0d5429"><em>${escapeHtml(t.signature)}</em></p>
      <p style="margin:0 0 30px;font-size:13px;color:#5d6b60">
        <a href="https://${t.adresse}" style="color:#5d6b60">precious-jus.com</a> · Montréal
      </p>
      <div style="padding-top:18px;border-top:1px solid #e4ded0">
        <p style="margin:0 0 10px;color:#5d6b60;font-size:12px;letter-spacing:.06em;text-transform:uppercase">${escapeHtml(t.recapitulatif)}</p>
        <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">
          ${recap
            .map(
              ([label, valeur]) => `<tr>
                <td style="padding:4px 18px 4px 0;color:#5d6b60;white-space:nowrap">${escapeHtml(label)}</td>
                <td style="padding:4px 0"><strong>${escapeHtml(valeur)}</strong></td>
              </tr>`,
            )
            .join("")}
        </table>
        <p style="margin:16px 0 6px;color:#5d6b60;font-size:12px;letter-spacing:.06em;text-transform:uppercase">${escapeHtml(t.votreMessage)}</p>
        <p style="margin:0;padding:12px 14px;background:#f7f2e7;border-radius:8px;white-space:pre-wrap;font-size:14px">${escapeHtml(payload.message)}</p>
      </div>
    </div>`;

  /*
   * L'objet reste sans émoji : le domaine vient d'être authentifié et sa
   * réputation se construit. Un émoji en objet est parfois pénalisé par les
   * filtres pendant cette période — il figure dans le corps du message, où
   * il ne coûte rien.
   */
  return { subject: objet, text, html };
}

/**
 * Messages d'erreur montrés au visiteur, dans la langue de sa page. Les
 * journaux du serveur, eux, restent en français : ils ne sont lus que par
 * la personne qui maintient le site.
 */
const ERREURS: Record<
  Langue,
  {
    tropRapide: string;
    tropLongtemps: string;
    nom: string;
    courriel: string;
    message: string;
    tropDeDemandes: string;
    indisponible: string;
    refuse: string;
  }
> = {
  fr: {
    tropRapide: "Envoi trop rapide. Réessayez dans un instant.",
    tropLongtemps:
      "La page est ouverte depuis longtemps. Rechargez-la puis réessayez.",
    nom: "Merci d'indiquer votre nom.",
    courriel: "L'adresse courriel semble incorrecte.",
    message: "Merci de préciser votre demande.",
    tropDeDemandes:
      "Trop de demandes envoyées coup sur coup. Réessayez dans quelques minutes.",
    indisponible: "Le service d'envoi est momentanément indisponible.",
    refuse:
      "Le service d'envoi a refusé la demande. Écrivez-nous directement en attendant.",
  },
  en: {
    tropRapide: "Sent too quickly. Please try again in a moment.",
    tropLongtemps:
      "This page has been open for a long time. Reload it and try again.",
    nom: "Please enter your name.",
    courriel: "The email address looks incorrect.",
    message: "Please tell us a little more about your request.",
    tropDeDemandes:
      "Too many requests sent in a row. Please try again in a few minutes.",
    indisponible: "The sending service is temporarily unavailable.",
    refuse:
      "The sending service refused the request. Please write to us directly in the meantime.",
  },
};

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return json({ error: "Méthode non autorisée." }, 405);
  }

  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey && !process.env["BREVO_API_KEY"]) {
    // Aucun service configuré : le site retombera sur la messagerie du
    // visiteur, sans rien perdre de sa saisie.
    return json({ error: "Service d'envoi non configuré." }, 501);
  }

  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Requête illisible." }, 400);
  }

  const langue: Langue = clean(raw["lang"], 5) === "en" ? "en" : "fr";
  const erreur = ERREURS[langue];

  // Piège à robots : ce champ est invisible dans le formulaire.
  if (clean(raw["website"], 10)) {
    // On répond comme si tout allait bien : inutile d'informer l'automate.
    return json({ ok: true }, 200);
  }

  /*
   * Durée de remplissage mesurée par le navigateur puis transmise.
   * On ne compare jamais l'heure du client à celle du serveur : rien ne
   * garantit qu'elles soient synchronisées, et quelques secondes d'écart
   * suffiraient à rejeter une saisie parfaitement normale.
   */
  const elapsed = Number(raw["elapsedMs"]) || 0;
  if (elapsed < MIN_FILL_MS) {
    return json(
      { error: erreur.tropRapide },
      400,
    );
  }
  if (elapsed > MAX_FILL_MS) {
    return json(
      {
        error: erreur.tropLongtemps,
      },
      400,
    );
  }

  const payload: Payload = {
    name: clean(raw["name"], LIMITS["name"]!),
    email: clean(raw["email"], LIMITS["email"]!),
    phone: clean(raw["phone"], LIMITS["phone"]!),
    subject: clean(raw["subject"], LIMITS["subject"]!) || "Demande",
    date: clean(raw["date"], LIMITS["date"]!),
    message: clean(raw["message"], LIMITS["message"]!),
    details: {},
    categorie: clean(raw["categorie"], 20),
    // Toute valeur autre que « en » donne le français : c'est la langue de
    // la maison, et celle de toutes les demandes antérieures à ce champ.
    lang: langue,
  };

  const details = raw["details"];
  if (details && typeof details === "object") {
    for (const [label, value] of Object.entries(
      details as Record<string, unknown>,
    )) {
      const key = clean(label, 40);
      const text = clean(value, 160);
      if (key && text) payload.details[key] = text;
    }
  }

  if (payload.name.length < 2) {
    return json({ error: erreur.nom }, 400);
  }
  if (!validEmail(payload.email)) {
    return json({ error: erreur.courriel }, 400);
  }
  if (payload.message.length < 5) {
    return json({ error: erreur.message }, 400);
  }

  // Quota compté ici seulement : la demande est complète et valide, c'est un
  // vrai envoi.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "inconnue";
  if (await rateLimited(ip)) {
    return json(
      {
        error: erreur.tropDeDemandes,
      },
      429,
    );
  }

  const lines: Array<[string, string]> = [
    ["Nom", payload.name],
    ["Courriel", payload.email],
    ["Téléphone", payload.phone],
    ["Date souhaitée", payload.date],
    ["Nature de la demande", payload.subject],
    // Une demande venue de la version anglaise arrive avec des libellés en
    // anglais : on le signale en tête, pour que la réponse parte dans la
    // langue du client.
    ...(payload.lang === "en"
      ? ([["Langue", "anglais — demande envoyée depuis la version anglaise du site"]] as Array<[string, string]>)
      : []),
    ...Object.entries(payload.details),
  ].filter(([, value]) => value) as Array<[string, string]>;

  const text = [
    ...lines.map(([label, value]) => `${label} : ${value}`),
    "",
    "Message :",
    payload.message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#17321f;line-height:1.55">
      <h2 style="margin:0 0 4px;font-size:18px">Nouvelle demande — ${escapeHtml(payload.subject)}</h2>
      <p style="margin:0 0 18px;color:#5d6b60;font-size:13px">Envoyée depuis le site Precious</p>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">
        ${lines
          .map(
            ([label, value]) => `<tr>
              <td style="padding:6px 18px 6px 0;color:#5d6b60;white-space:nowrap">${escapeHtml(label)}</td>
              <td style="padding:6px 0"><strong>${escapeHtml(value)}</strong></td>
            </tr>`,
          )
          .join("")}
      </table>
      <p style="margin:22px 0 6px;color:#5d6b60;font-size:13px">Message</p>
      <p style="margin:0;padding:14px 16px;background:#f7f2e7;border-radius:8px;white-space:pre-wrap">${escapeHtml(payload.message)}</p>
    </div>`;

  /*
   * Choix du service d'envoi.
   *
   * Brevo l'emporte s'il est configuré : il n'exige qu'une adresse
   * d'expéditeur vérifiée, là où Resend réclame un domaine vérifié pour
   * écrire ailleurs qu'au titulaire du compte.
   */
  const brevoKey = process.env["BREVO_API_KEY"];
  const from =
    process.env["CONTACT_FROM"] ?? "Precious <onboarding@resend.dev>";
  const to = process.env["CONTACT_TO"] ?? "Preciousck384@gmail.com";

  /** Sépare « Nom <adresse> » en ses deux parties. */
  function splitAddress(value: string): { name: string; email: string } {
    const match = value.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
    if (match) return { name: match[1] ?? "Precious", email: match[2]! };
    return { name: "Precious", email: value.trim() };
  }

  const sender = splitAddress(from);

  /*
   * Destinataire ramené en minuscules.
   *
   * Les services d'envoi comparent l'adressee caractère par caractère pour
   * vérifier leurs restrictions (Resend n'autorise l'écriture qu'au titulaire
   * du compte tant qu'aucun domaine n'est vérifié). Une simple majuscule dans
   * la variable suffit à faire échouer ce contrôle, alors que la livraison,
   * elle, ignore la casse.
   */
  const recipient = splitAddress(to.toLowerCase());

  /**
   * Expédie un courriel par le service configuré.
   * Une seule fonction pour les deux messages : la notification adressée à
   * Precious et l'accusé de réception adressé à la personne.
   */
  async function envoyer(message: {
    to: string;
    replyTo: string;
    subject: string;
    text: string;
    html: string;
  }): Promise<Response> {
    return brevoKey
      ? fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            "api-key": brevoKey,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            sender: { name: sender.name, email: sender.email },
            to: [{ email: message.to }],
            replyTo: { email: message.replyTo },
            subject: message.subject,
            textContent: message.text,
            htmlContent: message.html,
          }),
        })
      : fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from,
            to: [message.to],
            reply_to: message.replyTo,
            subject: message.subject,
            text: message.text,
            html: message.html,
          }),
        });
  }

  let response: Response;
  try {
    // Notification à Precious. Répondre au courriel répond au client.
    response = await envoyer({
      to: recipient.email,
      replyTo: payload.email,
      subject: `Precious — ${payload.lang === "en" ? "[EN] " : ""}${payload.subject} — ${payload.name}`,
      text,
      html,
    });
  } catch (cause) {
    // Service d'envoi injoignable : on le dit clairement plutôt que de
    // laisser croire que la demande est partie.
    console.error("[contact] Service d'envoi injoignable :", cause);
    return json(
      { error: erreur.indisponible },
      503,
    );
  }

  if (!response.ok) {
    const detail = await response.text();
    const cause = diagnose(response.status, detail);

    /*
     * Journal détaillé, lisible dans Vercel → Logs, filtre /api/contact.
     * C'est ici que se lit la vraie cause d'un refus.
     */
    console.error(
      `[contact] Resend a refusé l'envoi — HTTP ${response.status} — ${detail}`,
    );
    console.error(`[contact] Cause probable : ${cause}`);

    /*
     * Un refus de Resend vient presque toujours de la configuration, pas de
     * la personne qui remplit le formulaire : on lui montre un message neutre
     * et on garde le diagnostic pour l'exploitant.
     *
     * `DEBUG_CONTACT=1` dans les variables Vercel ajoute le motif exact à la
     * réponse — pratique pendant la mise en service, à retirer ensuite.
     */
    return json(
      {
        error: erreur.refuse,
        ...(process.env["DEBUG_CONTACT"] === "1"
          ? {
              diagnostic: cause,
              providerStatus: response.status,
              providerDetail: detail,
            }
          : {}),
      },
      502,
    );
  }

  /*
   * Accusé de réception adressé à la personne.
   *
   * Envoyé après la notification, et volontairement sans incidence sur la
   * réponse : si celui-ci échoue, la demande est déjà chez Precious, donc
   * l'essentiel est fait. On enregistre l'échec et on continue.
   *
   * `replyTo` pointe vers la boîte de Precious : une réponse du client
   * arrive donc chez elle même si l'adresse d'expédition ne reçoit rien.
   */
  try {
    const accuse = accuseReception(payload);
    const suite = await envoyer({
      to: payload.email,
      replyTo: recipient.email,
      subject: accuse.subject,
      text: accuse.text,
      html: accuse.html,
    });
    if (!suite.ok) {
      console.error(
        `[contact] Accusé de réception refusé — HTTP ${suite.status} — ${await suite.text()}`,
      );
    }
  } catch (cause) {
    console.error("[contact] Accusé de réception non envoyé :", cause);
  }

  return json({ ok: true }, 200);
}
