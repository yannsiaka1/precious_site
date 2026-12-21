import type * as FR from "../offerings";
import { eventFields } from "./forms";

/**
 * Offres, version anglaise.
 *
 * Traduction faite à la main, phrase par phrase, à partir de
 * `src/content/offerings.ts` : même ordre, mêmes images, mêmes liens de
 * paiement. Orthographe canadienne (flavour, colour, enrolment, instalment).
 * Les noms de produits et de lieux restent en français.
 */

export const services: typeof FR.services = [
  {
    id: "jus",
    tab: "Natural juices",
    title: "Natural juices",
    eyebrow: "Pressed, colourful, made to order",
    description:
      "Drinks bursting with flavour, made for everyday life as much as for your receptions. Each recipe is put together according to the season and to what you are serving.",
    features: [
      "Order by the bottle or in bulk",
      "Individual or event sizes",
      "Fruity, spiced recipes with no added sugar",
    ],
    action: "Order juices",
    galleryLayout: "unique",
    gallery: [
      {
        src: "/assets/galerie/jus-gingembre.webp",
        alt: "Precious ginger juice served in a glass, with lemon and fresh ginger",
        caption: "Ginger juice — our signature",
      },
      {
        src: "/assets/galerie/jus-hibiscus.webp",
        alt: "Bottle of Precious Tango, hibiscus flower and ginger juice",
        caption: "Tango — hibiscus & ginger",
      },
      {
        src: "/assets/galerie/jus-vert.webp",
        alt: "Bottle of Precious Détox, green juice with spinach, cucumber and celery",
        caption: "Détox — the green juice",
      },
      {
        src: "/assets/galerie/jus-gingembre-classique.webp",
        alt: "Bottle of Precious ginger juice in the classic size",
        caption: "Classic size, 474 ml",
      },
    ],
    formIntro:
      "Tell us what you need, and we'll get back to you with quantities and timelines.",
    fields: [
      {
        name: "quantite",
        label: "Quantity",
        type: "text",
        placeholder: "12 bottles, 5 litres…",
        half: true,
      },
      { name: "date", label: "Needed by", type: "date", half: true },
    ],
  },
  {
    id: "donuts",
    tab: "Donuts",
    title: "Handcrafted donuts",
    eyebrow: "The house's sweet touch",
    description:
      "Assortments to share, to give or to set in the middle of the table. Flavours, glazes and quantities are chosen with you to suit the occasion.",
    features: [
      "Assorted boxes of 6, 12 or 24",
      "Creations for birthdays and celebrations",
      "Glazes and toppings made to your liking",
    ],
    action: "Order donuts",
    gallery: [
      {
        src: "/assets/galerie/donuts-1.webp",
        alt: "Box of assorted Precious donuts",
        caption: "Donuts made with love",
      },
      {
        src: "/assets/galerie/donuts-3.webp",
        alt: "Three glazed Precious donuts",
      },
      {
        src: "/assets/galerie/donuts-2.webp",
        alt: "Sweet donuts on a plate",
        caption: "Soft, generous, never dull",
      },
    ],
    formIntro:
      "Tell us about the occasion: we'll put the box together with you.",
    fields: [
      {
        name: "quantite",
        label: "Number of donuts",
        type: "text",
        placeholder: "6, 12, 24…",
        half: true,
      },
      { name: "date", label: "Needed by", type: "date", half: true },
    ],
  },
  {
    id: "evenements",
    tab: "Cocktails & Events",
    title: "Cocktails & Events",
    eyebrow: "An experience designed for your guests",
    description:
      "Precious creates and serves alcohol-free cocktails matched to your theme, your colours and your guests — from the first conversation to the service on the day.",
    features: [
      "Custom-made drinks menu",
      "On-site service and styling",
      "Weddings, birthdays, corporate events",
    ],
    action: "Request a quote",
    gallery: [
      {
        src: "/assets/galerie/cocktails-7.webp",
        alt: "Precious juice bar set up for a reception",
        caption: "Your bar, in your colours",
      },
      {
        src: "/assets/galerie/cocktails-3.webp",
        alt: "Cocktail flutes with flower petals",
      },
      {
        src: "/assets/galerie/cocktails-9.webp",
        alt: "Colourful cocktails lined up on a display stand",
      },
      {
        src: "/assets/galerie/cocktails-5.webp",
        alt: "Blueberry cocktails and mango fruit cups",
        caption: "Every menu is custom-made",
      },
      {
        src: "/assets/galerie/cocktails-4.webp",
        alt: "Mango fruit cups and fresh strawberries",
      },
      {
        src: "/assets/galerie/cocktails-8.webp",
        alt: "Watermelon and melon carving at an event",
      },
      {
        src: "/assets/galerie/cocktails-6.webp",
        alt: "Cups of fresh fruit from the Precious juice bar",
      },
      {
        src: "/assets/galerie/cocktails-1.webp",
        alt: "Ginger juice fountain and kiwi cocktails",
      },
      {
        src: "/assets/galerie/cocktails-2.webp",
        alt: "Precious serving guests at an event",
        caption: "We serve, you enjoy",
      },
      {
        src: "/assets/galerie/cocktails-16.webp",
        alt: "Precious juice bar set up for an event: mocktails in rows, ginger juice and hibiscus flower juice fountains",
        caption: "The bar, set up at your venue",
      },
      {
        src: "/assets/galerie/cocktails-10.webp",
        alt: "Orange and purple mocktail flutes garnished with orange and dill, stacked in a pyramid",
      },
      {
        src: "/assets/galerie/cocktails-11.webp",
        alt: "Pyramid of two-tone mocktails on a display stand, white and orange floral decor",
      },
      {
        src: "/assets/galerie/cocktails-12.webp",
        alt: "Pineapple mocktail coupes and two-tone flutes, autumn decor",
      },
      {
        src: "/assets/galerie/cocktails-13.webp",
        alt: "Creamy pineapple mocktail coupes, garnished with a pandan leaf",
      },
      {
        src: "/assets/galerie/cocktails-14.webp",
        alt: "Golden mocktail glasses topped with foam and dried lemon, next to red mocktails",
      },
      {
        src: "/assets/galerie/cocktails-15.webp",
        alt: "Display stand of golden and red mocktails, white and orange floral decor",
      },
      {
        src: "/assets/galerie/cocktails-19.webp",
        alt: "Precious juice bar set up outdoors: mojitos, orange cocktails and a ginger juice fountain",
        caption: "Outdoors too",
      },
      {
        src: "/assets/galerie/cocktails-20.webp",
        alt: "Blue cocktails and passion fruit coupes set up outside, white and gold floral decor",
      },
      {
        src: "/assets/galerie/cocktails-17.webp",
        alt: "Precious reception table set along its full length: margaritas, mimosas and golden mocktails",
      },
      {
        src: "/assets/galerie/cocktails-18.webp",
        alt: "Precious juice bar seen end to end, tiered display stands and floral arrangements",
      },
      {
        src: "/assets/galerie/cocktails-21.webp",
        alt: "Precious mocktail bar set in front of three floral arrangements: two-tone flutes, red coupes and a pink mint drink fountain",
        caption: "Styled in the reception's colours",
      },
      {
        src: "/assets/galerie/cocktails-23.webp",
        alt: "Mocktail flutes shading from red to yellow, garnished with cucumber, next to pink flutes with dried petals",
      },
      {
        src: "/assets/galerie/cocktails-24.webp",
        alt: "Pink flutes with a purple rim, garnished with dried rose petals, on a clear display stand",
      },
      {
        src: "/assets/galerie/cocktails-25.webp",
        alt: "Red mocktail coupes with a coconut-frosted rim, decorated with a flower, between savoury waffles and mini burgers",
      },
      {
        src: "/assets/galerie/cocktails-29.webp",
        alt: "Precious reception table seen end to end: two-tone flutes, frosted red coupes and savoury waffles",
      },
      {
        src: "/assets/galerie/cocktails-22.webp",
        alt: "Precious mocktail bar in blue and white: orange pineapple drinks, green lime juices, cucumber flutes and fruit cups",
        caption: "Another theme, another menu",
      },
      {
        src: "/assets/galerie/cocktails-28.webp",
        alt: "Glasses shading from orange to red topped with pineapple, and green juices garnished with a slice of lime",
      },
      {
        src: "/assets/galerie/cocktails-27.webp",
        alt: "Clear mocktail flutes wrapped in a ribbon of cucumber, on a turquoise table runner",
      },
      {
        src: "/assets/galerie/cocktails-26.webp",
        alt: "Mint green mocktail coupes with a blue coconut rim, garnished with pineapple and a cherry",
      },
    ],
    formIntro:
      "Tell us about your event: we'll send you a drinks menu and a quote.",
    fields: [
      { name: "date", label: "Event date", type: "date", half: true },
      ...eventFields,
    ],
  },
];

/**
 * Les formations sont données en français (choix confirmé par Precious) :
 * la page anglaise l'annonce dès l'étiquette de format, pour qu'un visiteur
 * anglophone ne s'inscrive pas en croyant suivre un cours en anglais.
 */
export const formations: typeof FR.formations = [
  {
    id: "presentiel",
    badge: "In person",
    format: "Montréal · Small groups · Taught in French",
    duree: "One 8-hour day, 9 a.m. to 5 p.m.",
    title: "Juice, cocktail & mocktail training — in person",
    intro:
      "Hands-on training in Montréal, where you learn by doing. You leave able to create cocktails and mocktails like no others, set up a full bar, run an event service from the first conversation to the teardown — and get your work known once you're back home.",
    programme: [
      "Preparing drinks from start to finish: choosing ingredients, putting them together, measuring, keeping and storing",
      "Creating original cocktails and mocktails: balancing flavours, textures, colours, garnishes",
      "Building a menu that matches the theme, colours and mood a client asks for",
      "Choosing and managing your equipment: quantities, setup, upkeep, transport",
      "Preparing and running an event service, from the quote to the teardown",
      "Building your online presence: photographing your creations, posting, landing your first clients",
      "The secrets and inner workings of the trade — the kind you only learn from someone who practises it",
    ],
    includes: [
      "The full in-person training, in Montréal",
      "Practical exercises and live coaching",
      "The Precious book included",
      "1 month of personalized follow-up after the training",
      "1 hands-on placement at an official Precious event, depending on availability",
    ],
    price: "$2,000 CAD",
    priceNote:
      "Pay in full, or in 3 monthly instalments of $667 — $2,001 in total, the difference coming from rounding the instalment. No other fees. Enrolment confirmed as soon as the first payment is made. Hands-on placements are offered depending on the services, events and spots available.",
    cta: "Pay in full — $2,000",
    ctaAria: "Pay in full — $2,000, in-person training",
    url: "https://payhip.com/order?link=reUX6&pricing_plan=18B15gV2BZ",
    echelonne: {
      cta: "3 payments — $667/month",
      ctaAria: "3 payments — $667/month, in-person training",
      url: "https://payhip.com/order?link=reUX6&pricing_plan=ZjBLo40rzm",
    },
  },
  {
    id: "en-ligne",
    badge: "Online",
    format: "Remote · Video sessions · Taught in French",
    duree: "3 sessions of 2.5 hours, by video call",
    title: "Juice, cocktail & mocktail training — online",
    intro:
      "Precious know-how, wherever you are. Same creative program, same standards: you learn to create, present and sell original cocktails and mocktails, with support that doesn't stop when the session ends.",
    programme: [
      "Preparing drinks from start to finish: choosing ingredients, putting them together, measuring, keeping and storing",
      "Creating original cocktails and mocktails: balancing flavours, textures, colours",
      "Building a menu that matches the theme and colours of an event",
      "Choosing and managing your equipment: quantities, setup, upkeep",
      "Preparing and running a service, from the quote to the big day",
      "Building your online presence and finding your first clients",
      "The secrets and inner workings of the trade, explained plainly",
    ],
    includes: [
      "Access to the Precious online training",
      "The Precious book included",
      "1 month of personalized follow-up after the training",
      "1 hands-on placement at an official Precious event, depending on availability",
    ],
    price: "$1,500 CAD",
    priceNote:
      "Pay in full, or in 3 monthly instalments of $500, with no extra fees. Enrolment confirmed as soon as the first payment is made. Hands-on placements are offered depending on the services, events and spots available.",
    cta: "Pay in full — $1,500",
    ctaAria: "Pay in full — $1,500, online training",
    url: "https://payhip.com/order?link=X3taT&pricing_plan=V6B73gDJBr",
    echelonne: {
      cta: "3 payments — $500/month",
      ctaAria: "3 payments — $500/month, online training",
      url: "https://payhip.com/order?link=X3taT&pricing_plan=YLBNg0rMGK",
    },
  },
];

export const inscription: typeof FR.inscription = [
  "You fill in your details and make your secure payment — in full, or the first of three instalments.",
  "Your enrolment is confirmed right after that first payment.",
  "You open your participant area — through the link shown after payment or the email you receive — by signing in with the email address and password chosen at checkout.",
  "The Precious team writes to you within 24 hours: date, time, exact location or video call link, and all the practical details.",
];

export const ebook: typeof FR.ebook = {
  badge: "Ebook",
  format: "Digital · Given to enrolled participants",
  title: "The Precious guide",
  intro:
    "The book our participants receive. It sets out the house method: how a recipe is built, why some pairings work and others don't, and the techniques that make the difference between a decent drink and one people remember.",
  disponibilite:
    "It is included in both trainings, in person and online, and is not sold separately for now.",
  highlights: [
    "Juice, cocktail and mocktail recipes, explained step by step",
    "The logic of flavour pairings: sweetness, acidity, bitterness, spice",
    "Building a consistent menu around a theme and its colours",
    "Plating, garnishing and photographing your creations so they look irresistible",
    "The equipment you really need — and what you can do without at first",
    "Storage, quantities and preparing ahead",
  ],
  cover: {
    kicker: "The guide",
    title: "Precious",
    footer: "Natural drinks & creativity",
  },
};

export const savoirFaire: typeof FR.savoirFaire = [
  {
    pillar: "Learn",
    pillarDetail: "Training and guide (ebook)",
    title: "Making natural drinks",
    description:
      "Become an expert in making cocktails and mocktails, and in running your own business, with our hands-on training.",
    image: "/assets/savoir-formation.webp",
    alt: "Precious training workshop around a counter laden with fruit",
    target: "academie",
    offset: "low",
  },
  {
    pillar: "Savour",
    pillarDetail: "Juices and donuts to order and in stores",
    title: "Making wholesome donuts",
    description:
      "Health and indulgence: generous donuts that are good for the body.",
    image: "/assets/savoir-donuts.webp",
    alt: "Two people glazing donuts in the Precious kitchen",
    target: "donuts",
    offset: "high",
  },
  {
    pillar: "Celebrate",
    pillarDetail: "Cocktails, mocktails and event service",
    title: "Making fruit cocktails",
    description:
      "Health and well-being: wholesome drinks with a variety of flavours, and above all good for the body.",
    image: "/assets/savoir-cocktails.webp",
    alt: "Precious team making fruit cocktails",
    target: "evenements",
    offset: "mid",
  },
];

export const maison: typeof FR.maison = [
  {
    id: "histoire",
    chapter: "Our story",
    lead: "A simple belief: bringing people together around authentic, warm and natural experiences.",
    paragraphs: [
      "Driven by a passion for flavour, sharing and well-being, we began by imagining moments where fresh drinks, creativity and meeting people come together to make memories.",
      "Over time, this vision took shape and gave rise to several complementary worlds: the juice bar and its event cocktails, Precious Jus and its 100% natural drinks, Precious Donuts and its sweet touch.",
      "Today, these three worlds move forward together with the same ambition: sincere, accessible and creative products and experiences.",
    ],
    image: "/assets/maison-portrait.webp",
    alt: "Precious in front of a juice bar she has just set up for an event",
    imageStyle: "portrait",
  },
  {
    id: "valeurs",
    chapter: "Our values",
    lead: "Our work rests on values that are simple, but essential.",
    paragraphs: [
      "Naturalness comes first and guides every choice we make: authentic ingredients, carefully selected to preserve their qualities and flavours.",
      "Health and freshness are at the heart of our approach. We believe it is possible to combine pleasure, balance and well-being through indulgent, responsible creations.",
      "Accessibility matters to us: offering quality experiences that are easy to understand and open to everyone. And originality feeds our creativity — we are always looking to reinvent the rules.",
    ],
    image: "/assets/maison-valeurs.webp",
    alt: "Ginger juice fountain and cocktails set up for a reception",
    imageStyle: "paysage",
  },
  {
    id: "vision",
    chapter: "Vision & commitment",
    lead: "To become a reference in the art of creating natural, convivial experiences.",
    paragraphs: [
      "Where pleasure, learning and authenticity meet. We are committed to offering responsible services, to showcasing artisanal know-how and to passing on our passion through training.",
      "Every project is a collaboration: a chance to understand our clients' needs and to design a custom experience.",
      "Beyond products and services, our ambition is simple: to build connections, inspire healthier habits and bring a touch of freshness and elegance to every event as much as to everyday life.",
    ],
    image: "/assets/galerie/cocktails-7.webp",
    alt: "Precious juice bar set up for an event",
    imageStyle: "paysage",
  },
];

/**
 * État de la fiche Google : mêmes chiffres que la version française, seule
 * la date est écrite à l'anglaise.
 */
export const ficheGoogle: typeof FR.ficheGoogle = {
  note: "5.0",
  total: 12,
  releve: "December 18, 2026",
  url: "https://maps.app.goo.gl/WGDr5vGE1jP8sdWr7",
};

/**
 * Avis traduits du français.
 *
 * La page affiche sous chaque avis qu'il est traduit (`ui.avis.traduit`) :
 * aucune de ces phrases ne doit passer pour les mots exacts de son auteur.
 * La traduction reste au plus près du texte d'origine, ton compris ; les noms
 * propres (Precious Jus, bissap) ne sont pas traduits.
 */
export const testimonials: typeof FR.testimonials = [
  {
    quote:
      "I finally tried Precious Jus's natural juices and honestly, I recommend them! The juices are fresh, natural and really delicious. My favourite is still the bissap, a real treat! If you love good natural juices made with love, don't hesitate to order from Precious Jus. You're in for a treat!",
    author: "Linda L.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote:
      "I really appreciate it, the service is impeccable. Precious is always smiling and welcoming. I really liked the piña colada, I recommend it!",
    author: "Melanie K.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote:
      "I really liked the natural ginger drinks, and the hibiscus flower juice was really very fresh.",
    author: "Hillary S.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote: "Precious Jus is a professional, welcoming and dynamic team.",
    author: "Liliane M.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote: "Excellent service.",
    author: "Cheikh Tidiane B.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote: "Precious Jus is truly exceptional.",
    author: "Duval K.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote: "This business is exceptional.",
    author: "Tresor P.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote: "Very satisfied.",
    author: "Makola B.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote: "Great.",
    author: "Francky D.",
    role: "Google review",
    etoiles: 5,
  },
  {
    quote: "It was really good. 100% natural juice. Well done.",
    author: "Reine F.",
    role: "Facebook review",
  },
  {
    quote:
      "Beautiful work. The taste and the quantity were both there. Well done.",
    author: "Fatou D.",
    role: "Facebook review",
  },
  {
    quote:
      "With Precious 100% bio, your event takes on an extraordinary image.",
    author: "Joël Z.",
    role: "Facebook review",
  },
  {
    quote:
      "Thank you for your professionalism. Looking forward to working together again.",
    author: "Réseau des Femmes en Action",
    role: "Partner organization",
  },
  {
    quote: "Thank you so much for the excellent service.",
    author: "BAI — Bienvenue à l'immigrant",
    role: "Partner organization",
  },
  {
    quote:
      "It was a great pleasure working with you, you are truly professional! And the quality of the products is extraordinary.",
    author: "Anastasie N.",
    role: "Facebook review",
  },
  {
    quote: "Healthy and tasty juices.",
    author: "Edith M.",
    role: "Facebook review",
  },
  {
    quote: "A very satisfied customer. Thank you so much!",
    author: "Christmène B.",
    role: "Facebook review",
  },
];

export const questionsFormation: typeof FR.questionsFormation = [
  {
    question: "How long is the training?",
    reponse:
      "In person: one full 8-hour day, from 9 a.m. to 5 p.m. Online: three 2.5-hour sessions by video call. Dates are set with the trainer. Both trainings are taught in French.",
  },
  {
    question: "Do you also learn to make juices, or only cocktails?",
    reponse:
      "Both. Drink preparation is taught from start to finish: choosing ingredients, putting them together, measuring, keeping and storing.",
  },
  {
    question: "What is the hands-on placement?",
    reponse:
      "You take part in an official Precious event. You follow the whole process: preparation, logistics, setup, service — and how billing is worked out according to the size of the event.",
  },
  {
    question: "When do the sessions take place?",
    reponse:
      "The trainer writes to you within 24 hours of enrolment to set the date, time and location — or your video call link.",
  },
  {
    question: "What does the month of follow-up include?",
    reponse:
      "Support by email, with no limit on questions, for the month after the training.",
  },
  {
    question: "How does payment work?",
    reponse:
      "Your choice: in full, or in 3 monthly instalments with no fees. Payment is secure, your enrolment is confirmed with the first payment and you can open your participant area right away.",
  },
];

export const albums: typeof FR.albums = [
  {
    id: "evenements",
    label: "Events & cocktails",
    blurb: "Juice bars, custom menus and styling.",
    images: services[2]?.gallery ?? [],
  },
  {
    id: "jus",
    label: "Natural juices",
    blurb: "The pressed range, from ginger to red berries.",
    images: services[0]?.gallery ?? [],
  },
  {
    id: "donuts",
    label: "Donuts",
    blurb: "Assorted boxes and sweet creations.",
    images: services[1]?.gallery ?? [],
  },
  {
    id: "bouchees",
    label: "Finger foods & appetizers",
    blurb: "Mini burgers, sandwiches, croissants and treats to share.",
    images: [
      {
        src: "/assets/galerie/bouchees-1.webp",
        alt: "Platter of garnished mini burgers, topped with radishes on skewers",
        caption: "Garnished mini burgers",
      },
      {
        src: "/assets/galerie/bouchees-2.webp",
        alt: "Platter of ham and cheese mini croissants and cherry tomato skewers",
      },
      {
        src: "/assets/galerie/bouchees-3.webp",
        alt: "Precious appetizer table: croissants, mini burgers and strawberry cupcakes",
        caption: "Appetizer table, ready to serve",
      },
      {
        src: "/assets/galerie/bouchees-4.webp",
        alt: "Tuna and egg mini club sandwiches, cherry tomato skewers",
      },
      {
        src: "/assets/galerie/bouchees-5.webp",
        alt: "Bowl of cheeses, nuts, almonds and fresh strawberries",
        caption: "Cheese and fruit platter",
      },
      {
        src: "/assets/galerie/bouchees-6.webp",
        alt: "Filled puff pastry bites topped with cheese and edible flowers, and ham and arugula mini sandwiches",
        caption: "Puff pastries and mini sandwiches",
      },
      {
        src: "/assets/galerie/bouchees-7.webp",
        alt: "Meatball and plantain skewers with bell pepper and red onion, on a bed of salad",
        caption: "Meatball and plantain skewers",
      },
      {
        src: "/assets/galerie/bouchees-8.webp",
        alt: "Savoury waffles topped with salad, cheese and cured ham, with a cherry tomato on a pick",
        caption: "Savoury waffles",
      },
      {
        src: "/assets/galerie/bouchees-9.webp",
        alt: "Brioche mini burgers with lettuce, tomato and pickle, on a wooden board",
      },
      {
        src: "/assets/galerie/bouchees-10.webp",
        alt: "Toasts with cream cheese, saucisson, chorizo and black olive",
      },
      {
        src: "/assets/galerie/bouchees-11.webp",
        alt: "Fresh fruit cups: pineapple, grapes, raspberries and blackberry",
        caption: "Fresh fruit cups",
      },
      {
        src: "/assets/galerie/bouchees-12.webp",
        alt: "Layered fresh fruit cups: melon, pineapple, pomegranate, kiwi and blueberries",
      },
    ],
  },
  {
    id: "formations",
    label: "Training",
    blurb: "Workshops, techniques and passing on know-how.",
    images: [
      {
        src: "/assets/galerie/cocktails-2.webp",
        alt: "Precious serving guests at an event",
      },
      {
        src: "/assets/galerie/cocktails-6.webp",
        alt: "Cups of fresh fruit prepared by Precious",
      },
      {
        src: "/assets/galerie/cocktails-1.webp",
        alt: "Ginger juice fountain and kiwi cocktails",
      },
      {
        src: "/assets/galerie/cocktails-9.webp",
        alt: "Colourful cocktails lined up on a display stand",
      },
    ],
  },
];
