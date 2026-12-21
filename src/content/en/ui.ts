import type { ui as UiFr } from "../ui";

/**
 * Textes d'interface, version anglaise. Même objet que `src/content/ui.ts`,
 * clé pour clé : le type l'impose.
 *
 * Choix de traduction (détaillés dans le document de relecture) :
 * - orthographe canadienne : colour, flavour, enrolment ;
 * - « 100 % bio » devient « 100% natural » : « organic » est une mention
 *   réglementée, et Precious n'a pas de certification biologique ;
 * - les guillemets français deviennent des guillemets anglais.
 */
export const ui: typeof UiFr = {
  langue: {
    code: "en",
    autre: {
      libelle: "Français",
      nomAccessible: "Version française",
      href: "/",
      hreflang: "fr-CA",
      lang: "fr",
    },
    confidentialite: "/en/privacy",
  },

  app: {
    allerAuContenu: "Skip to content",
  },

  intro: {
    nomAccessible: (marque) => `${marque} in pictures`,
    couperSon: "Mute the video",
    activerSon: "Turn on the video's sound",
    decouvrir: "Discover",
  },

  entete: {
    accueil: (marque) => `${marque} — home`,
    navigationPrincipale: "Main navigation",
    navigationMobile: "Mobile navigation",
    ouvrirMenu: "Menu",
    fermerMenu: "Close",
  },

  hero: {
    surtitre: "Plant-based craft",
    univers: "Juices · Donuts · Events · Training",
    titre: {
      avant: "",
      motFort: "Nature",
      apres: "in",
      ligne2: "every drop.",
    },
    phrases: [
      "Take care of your health and well-being with our pressed juices and sweet creations.",
      "Then make this know-how your own, with our ebook and training workshops.",
    ],
    ctaCreations: "Discover our creations",
    ctaFormations: "Explore the training",
    altBouteilles:
      "Precious juice bottles lined up: ginger, green detox juice and Tango hibiscus",
    atouts: [
      "100% natural",
      "Alcohol-free",
      "No artificial flavours",
      "Made to order",
      "At our retailers",
    ],
    sectionSuivante: "Go to the next section",
  },

  savoirFaire: {
    surtitre: "Our know-how",
    titre: "One house, three ways to bring joy.",
    voirDetails: "See the details",
  },

  creations: {
    surtitre: "Our creations",
    titre: "Choose your experience.",
    intro:
      "Craving something sweet, ordering drinks or dreaming up an event? Browse each world, then send your request in a few moments.",
    ongletsNom: "The Precious worlds",
    poserQuestion: "Ask a question",
    pointsDeVente: "Or come and see us",
  },

  academie: {
    surtitre: "The Precious academy",
    titre: "Know-how to savour. And to share.",
    inscription: "How enrolment works",
    programme: "What you'll learn",
    compris: "What's included",
    voirFormations: "See both trainings",
    questions: "Frequently asked questions",
  },

  maison: {
    surtitre: "About us",
    titre: "About Precious",
    chapitrePrecedent: "Previous chapter",
    chapitreSuivant: "Next chapter",
  },

  realisations: {
    surtitre: "Our work",
    titre: "A glimpse of the Precious world",
    nombreVisuels: (n) => `${n} photos`,
  },

  galerie: {
    nom: (titre) => `${titre} gallery`,
    fermer: "Close the gallery",
    precedent: "Previous photo",
    suivant: "Next photo",
    voirVisuel: (n) => `See photo ${n}`,
    voirPaire: (a, b) => `See photos ${a} and ${b}`,
  },

  avis: {
    surtitre: "Our community",
    titre: "Echoes of our events",
    accroche: "What they say",
    provenance:
      "Reviews left by our clients and partners on Google and on our Facebook page.",
    note: (note, total) => `${note} out of 5 — ${total} reviews on`,
    ficheGoogle: "our Google listing",
    releve: (date) => `, as of ${date}.`,
    partenaires: {
      avant: "Official drinks partner of the",
      lien: "2026 Benin National Day",
      apres:
        "(HCBE-Canada). Partner of Réseau des Femmes en Action and BAI — Bienvenue à l'immigrant.",
    },
    guillemets: ["“", "”"],
    traduit: "Translated from French",
    etoiles: (n) => `${n} out of 5 stars`,
    precedent: "Previous review",
    suivant: "Next review",
    avisDe: (auteur) => `Review by ${auteur}`,
    invitation: "Have you worked with Precious?",
    laisserAvis: "Leave a review",
    formulaire: {
      merci: "Thank you for your review.",
      recu: "We've received it. We'll talk with you before publishing it.",
      messagerie:
        "Your email app has opened with your review filled in: all that's left is to send it.",
      nom: "Your name",
      nomExemple: "First name and initial",
      occasion: "The occasion",
      occasionExemple: "Wedding, order, training…",
      courriel: "Email",
      courrielPrecision: "(so we can get back to you)",
      temoignage: "Your review",
      temoignageExemple: "Tell us in a few words…",
      envoyer: "Send my review",
      sujet: "Testimonial",
      detailOccasion: "Occasion",
    },
  },

  contact: {
    surtitre: "Let's talk about your project",
    titre: "Let's talk about what's next",
    ecrivez: "Write to us",
    question: "What experience can we create for you?",
    paragraphes: [
      "A wedding, a gala, a corporate event, a baby shower, a private reception, a birthday — or simply a juice order for the week and a box of donuts to give.",
      "Tell us the occasion, the number of guests and the date.",
      "We'll get back to you with a clear proposal — menu, quantities, timelines and price — with no commitment on your part.",
    ],
    ouTrouver: "Where to find our juices",
    surCommande: "And to order, anywhere in Montréal and the surrounding area.",
    nature: "What your request is about",
    evenement: "Your event",
    projet: "Your project",
    projetExemple: "Type of occasion, number of guests, quantities, questions…",
    autreDemande: "Make another request",
  },

  commande: {
    surtitre: "Your request",
    retour: "Back",
    // En anglais, le nom de l'univers garde ses majuscules : « Back to
    // Natural juices » se lit mieux qu'en minuscules forcées.
    revenirA: (univers) => `Back to ${univers}`,
    demande: "Your request",
    demandeExemple: "Flavours, constraints, questions…",
  },

  formulaire: {
    nomComplet: "Full name",
    nomExemple: "Your name",
    courriel: "Email",
    courrielExemple: "you@example.com",
    telephone: "Phone",
    telephoneExemple: "514 000 0000",
    date: "Preferred date",
    facultatif: "(optional)",
    choisir: "Choose…",
    piege: "Leave blank",
    envoyer: "Send my request",
    envoi: "Sending…",
    annuler: "Cancel",
    fermer: "Close",
    envoyee: "Your request is on its way.",
    prete: "Your message is ready to send.",
    merci: "Thank you for your trust. We'll get back to you shortly.",
    messagerie:
      "Your email app has opened with your request filled in. All that's left is to send it.",
    echec: "Your request couldn't be sent. Try again or write to us directly.",
    echecCourt: "Your request couldn't be sent.",
    tropDeDemandes:
      "Too many requests sent in a row. Please try again in a moment.",
    ecrireA: "You can also write to",
    consentement:
      "By sending this form, you agree that Precious may use this information to reply to you and prepare your request. It is never sold or shared for advertising purposes.",
    courrielSecours: {
      objet: (sujet) => `Precious request — ${sujet}`,
      nom: "Name",
      courriel: "Email",
      telephone: "Phone",
      date: "Preferred date",
      besoin: "Request",
    },
  },

  piedDePage: {
    hautDePage: (marque) => `${marque} — back to top`,
    nomNavigation: "Footer",
    exploration: "Explore",
    maison: "Precious",
    projet: "Have a project in mind?",
    projetTexte:
      "Leave your email address: we'll get in touch to talk about it.",
    adresse: "Your email address",
    envoyerRappel: "Send my callback request",
    envoi: "Sending…",
    envoye: "Thank you, we'll be in touch soon.",
    messagerie: "Your email app has opened: all that's left is to send it.",
    echec: "Sending failed — please use the form above.",
    droits: "All rights reserved.",
    confidentialite: "Privacy policy",
    lieu: "Montréal, Quebec",
    rappel: {
      nom: "Callback request",
      sujet: "Callback requested",
      message:
        "This person left their email address in the website footer to be contacted.",
    },
  },
};
