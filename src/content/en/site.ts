import type { site as SiteFr } from "../site";
import type { Elargi, NavLink } from "../types";

/**
 * Informations de la marque, version anglaise.
 *
 * Coordonnées, noms des détaillants et adresses sont repris tels quels : ce
 * sont des noms propres, et une adresse traduite ne mène plus nulle part.
 */
export const site: Elargi<typeof SiteFr> = {
  name: "Precious",
  tagline: "Naturally good",
  promise:
    "Natural juices, handcrafted donuts and custom alcohol-free cocktails in Montréal.",
  contact: {
    email: "Preciousck384@gmail.com",
    phone: "+1 514 977-2775",
    area: "Montréal and surrounding area",
    availability: "To order and by appointment",
  },
  pointsDeVente: [
    { nom: "Marché Ghanacan", adresse: "549 av. Ogilvy", ville: "Montréal" },
    { nom: "Maison Gloria", adresse: "2640 rue Bélanger", ville: "Montréal" },
    {
      nom: "Le Petit Sénégalais",
      adresse: "5176 ch. Queen-Mary",
      ville: "Montréal",
    },
    { nom: "Marché Rio", adresse: "6247 boul. Léger", ville: "Montréal-Nord" },
    {
      nom: "G.B. La Référence",
      adresse: "5852 rue Bélanger",
      ville: "Saint-Léonard",
    },
    {
      nom: "Marché Victoria",
      adresse: "577 boul. Saint-Martin O.",
      ville: "Laval",
    },
    {
      nom: "Local 108",
      adresse: "3075 ch. d'Oka",
      ville: "Sainte-Marthe-sur-le-Lac",
    },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/share/1BwKsN7ovA/" },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@precious100bio?_r=1&_t=ZS-98yAVVCb4hZ",
    },
    { label: "Instagram", href: "https://www.instagram.com/precious100bio/" },
  ],
};

export const navigation: NavLink[] = [
  { href: "#creations", label: "Our creations" },
  { href: "#academie", label: "Training & ebook" },
  { href: "#maison", label: "About us" },
  { href: "#realisations", label: "Our work" },
  { href: "#contact", label: "Contact" },
];

export const footerLinks: NavLink[] = [
  { href: "#temoignages", label: "Testimonials" },
];
