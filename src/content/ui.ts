/**
 * Textes d'interface : titres de section, boutons, libellés de formulaire,
 * messages d'état, noms accessibles.
 *
 * Ils vivaient jusqu'ici dans les composants. Ils sont réunis ici pour deux
 * raisons : la règle du dépôt (aucun texte écrit en dur dans un composant),
 * et la version anglaise, qui fournit le même objet dans
 * `src/content/en/ui.ts`. Le type de cet objet sert de contrat : une clé
 * ajoutée ici sans son équivalent anglais fait échouer `tsc`.
 *
 * Les fonctions servent aux phrases qui contiennent une valeur — un nom, un
 * numéro — parce que l'ordre des mots n'est pas le même d'une langue à
 * l'autre.
 */
export const ui = {
  /** Langue de la page et lien vers l'autre version. */
  langue: {
    /** Code transmis avec les formulaires : il choisit la langue de l'accusé de réception. */
    code: "fr",
    /** Lien vers l'autre langue, lu dans l'en-tête et le pied de page. */
    autre: {
      libelle: "English",
      nomAccessible: "English version",
      href: "/en/",
      hreflang: "en-CA",
      lang: "en",
    },
    /** Page de confidentialité de cette langue. */
    confidentialite: "/confidentialite",
  },

  app: {
    allerAuContenu: "Aller au contenu",
  },

  intro: {
    nomAccessible: (marque: string) => `${marque} en images`,
    couperSon: "Couper le son de la vidéo",
    activerSon: "Activer le son de la vidéo",
    decouvrir: "Découvrir",
  },

  entete: {
    accueil: (marque: string) => `${marque} — accueil`,
    navigationPrincipale: "Navigation principale",
    navigationMobile: "Navigation mobile",
    ouvrirMenu: "Menu",
    fermerMenu: "Fermer",
  },

  hero: {
    surtitre: "Artisanat Végétal",
    univers: "Jus · Donuts · Événements · Transmission",
    /**
     * Titre principal, découpé comme il est mis en page : la première ligne
     * en petites capitales avec un mot agrandi, la seconde en grand.
     */
    titre: {
      avant: "La",
      motFort: "Nature",
      apres: "dans",
      ligne2: "chaque goutte.",
    },
    phrases: [
      "Prenez soin de votre santé et de votre bien-être avec nos jus pressés et nos créations gourmandes.",
      "Puis faites de ce savoir-faire le vôtre, avec notre ebook et nos ateliers de formation.",
    ],
    ctaCreations: "Découvrir nos créations",
    ctaFormations: "Explorer les formations",
    altBouteilles:
      "Bouteilles de jus Precious alignées : gingembre, jus vert détox et Tango hibiscus",
    // Pas de « bio » : Precious n'a pas de certification biologique, et le mot
    // est réglementé au Canada comme au Québec.
    atouts: [
      "100 % naturel",
      "Sans alcool",
      "Sans arôme artificiel",
      "Sur commande",
      "Dans nos points de vente",
    ],
    sectionSuivante: "Aller à la section suivante",
  },

  savoirFaire: {
    surtitre: "Notre savoir-faire",
    titre: "Une seule maison, trois façons de faire plaisir.",
    voirDetails: "Voir les détails",
  },

  creations: {
    surtitre: "Nos créations",
    titre: "Choisissez votre expérience.",
    intro:
      "Une envie gourmande, une commande de boissons ou un événement à imaginer ? Parcourez chaque univers, puis envoyez votre demande en quelques instants.",
    ongletsNom: "Univers Precious",
    poserQuestion: "Poser une question",
    pointsDeVente: "Ou passez nous voir",
  },

  academie: {
    surtitre: "L'académie Precious",
    titre: "Le savoir-faire se savoure. Il se partage aussi.",
    inscription: "Comment se déroule l'inscription",
    programme: "Ce que vous apprenez",
    compris: "Ce qui est compris",
    voirFormations: "Voir les deux formations",
    questions: "Questions fréquentes",
  },

  maison: {
    surtitre: "La maison",
    titre: "À propos de Precious",
    chapitrePrecedent: "Chapitre précédent",
    chapitreSuivant: "Chapitre suivant",
  },

  realisations: {
    surtitre: "Réalisations",
    titre: "Un aperçu de l'univers Precious",
    nombreVisuels: (n: number) => `${n} visuels`,
  },

  galerie: {
    nom: (titre: string) => `Galerie ${titre}`,
    fermer: "Fermer la galerie",
    precedent: "Visuel précédent",
    suivant: "Visuel suivant",
    voirVisuel: (n: number) => `Voir le visuel ${n}`,
    voirPaire: (a: number, b: number) => `Voir les visuels ${a} et ${b}`,
  },

  avis: {
    surtitre: "Notre communauté",
    titre: "Les échos de notre passage",
    accroche: "Ce qu'ils disent",
    provenance:
      "Avis laissés par nos clients et partenaires sur Google et sur notre page Facebook.",
    /** « 5,0 sur 5 — 12 avis sur notre fiche Google, relevé du … » */
    note: (note: string, total: number) => `${note} sur 5 — ${total} avis sur`,
    ficheGoogle: "notre fiche Google",
    releve: (date: string) => `, relevé du ${date}.`,
    partenaires: {
      avant: "Partenaire boissons officiel de la",
      lien: "Fête nationale du Bénin 2026",
      apres:
        "(HCBE-Canada). Partenaire du Réseau des Femmes en Action et de BAI — Bienvenue à l'immigrant.",
    },
    guillemets: ["« ", " »"] as [string, string],
    /** Mention ajoutée sous un avis traduit ; vide en français. */
    traduit: "",
    etoiles: (n: number) => `${n} étoiles sur 5`,
    precedent: "Avis précédent",
    suivant: "Avis suivant",
    avisDe: (auteur: string) => `Avis de ${auteur}`,
    invitation: "Vous avez fait appel à Precious ?",
    laisserAvis: "Laisser un avis",
    formulaire: {
      merci: "Merci pour votre avis.",
      recu: "Il nous est parvenu. Nous le publierons après vous en avoir reparlé.",
      messagerie:
        "Votre messagerie s'est ouverte avec l'avis pré-rempli : il ne reste qu'à l'envoyer.",
      nom: "Votre nom",
      nomExemple: "Prénom et initiale",
      occasion: "L'occasion",
      occasionExemple: "Mariage, commande, formation…",
      courriel: "Courriel",
      courrielPrecision: "(pour vous recontacter)",
      temoignage: "Votre témoignage",
      temoignageExemple: "Racontez-nous en quelques mots…",
      envoyer: "Envoyer mon avis",
      /** Sujet transmis avec l'avis : il désigne la demande dans la boîte de Precious. */
      sujet: "Témoignage",
      /** Libellé de l'occasion dans le récapitulatif envoyé. */
      detailOccasion: "Occasion",
    },
  },

  contact: {
    surtitre: "Parlons de votre projet",
    titre: "Parlons de demain",
    ecrivez: "Écrivez-nous",
    question: "Quelle expérience créons-nous pour vous ?",
    paragraphes: [
      "Un mariage, un gala, un événement corporatif, un baby shower, une réception privée, un anniversaire — ou simplement une commande de jus pour la semaine et une boîte de donuts à offrir.",
      "Dites-nous l'occasion, le nombre de personnes et la date.",
      "Nous revenons vers vous avec une proposition claire — carte, quantités, délais et prix — sans engagement de votre part.",
    ],
    ouTrouver: "Où trouver nos jus",
    surCommande: "Et sur commande, partout à Montréal et dans les environs.",
    nature: "Nature de votre demande",
    evenement: "Votre événement",
    projet: "Votre projet",
    projetExemple:
      "Type d'occasion, nombre de personnes, quantités, questions…",
    autreDemande: "Faire une autre demande",
  },

  commande: {
    surtitre: "Votre demande",
    retour: "Retour",
    revenirA: (univers: string) => `Revenir à ${univers.toLowerCase()}`,
    demande: "Votre demande",
    demandeExemple: "Parfums, contraintes, questions…",
  },

  /** Éléments partagés par les formulaires. */
  formulaire: {
    nomComplet: "Nom complet",
    nomExemple: "Votre nom",
    courriel: "Courriel",
    courrielExemple: "vous@exemple.com",
    telephone: "Téléphone",
    telephoneExemple: "514 000 0000",
    date: "Date souhaitée",
    facultatif: "(facultatif)",
    choisir: "Choisir…",
    piege: "Ne pas remplir",
    envoyer: "Envoyer ma demande",
    envoi: "Envoi en cours…",
    annuler: "Annuler",
    fermer: "Fermer",
    envoyee: "Votre demande est partie.",
    prete: "Votre message est prêt à partir.",
    merci: "Merci pour votre confiance. Nous revenons vers vous rapidement.",
    messagerie:
      "Votre messagerie s'est ouverte avec la demande pré-remplie. Il ne reste qu'à l'envoyer.",
    echec: "L'envoi n'a pas abouti. Réessayez ou écrivez-nous directement.",
    echecCourt: "L'envoi n'a pas abouti.",
    tropDeDemandes:
      "Trop de demandes envoyées coup sur coup. Réessayez dans un instant.",
    ecrireA: "Vous pouvez aussi écrire à",
    consentement:
      "En envoyant ce formulaire, vous acceptez que Precious utilise ces renseignements pour vous répondre et préparer votre demande. Ils ne sont ni vendus ni transmis à des fins publicitaires.",
    /** Courriel préparé quand le service d'envoi est injoignable. */
    courrielSecours: {
      objet: (sujet: string) => `Demande Precious — ${sujet}`,
      nom: "Nom",
      courriel: "Courriel",
      telephone: "Téléphone",
      date: "Date souhaitée",
      besoin: "Besoin",
    },
  },

  piedDePage: {
    hautDePage: (marque: string) => `${marque} — haut de page`,
    nomNavigation: "Pied de page",
    exploration: "Exploration",
    maison: "La maison",
    projet: "Un projet en tête ?",
    projetTexte:
      "Laissez votre adresse : nous reprenons contact avec vous pour en parler.",
    adresse: "Votre adresse courriel",
    envoyerRappel: "Envoyer ma demande de rappel",
    envoi: "Envoi en cours…",
    envoye: "Merci, nous vous recontactons bientôt.",
    messagerie: "Votre messagerie s'est ouverte : il ne reste qu'à envoyer.",
    echec: "L'envoi a échoué — utilisez le formulaire ci-dessus.",
    droits: "Tous droits réservés.",
    confidentialite: "Politique de confidentialité",
    lieu: "Montréal, Québec",
    /** Demande de rappel, telle qu'elle arrive dans la boîte de Precious. */
    rappel: {
      nom: "Demande de rappel",
      sujet: "Rappel demandé",
      message:
        "Cette personne a laissé son adresse dans le pied de page du site pour être recontactée.",
    },
  },
};
