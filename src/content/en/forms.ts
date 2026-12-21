import type { RequestField } from "../types";

/**
 * Formulaires, version anglaise. Les noms de champ (`name`) ne changent pas :
 * ce sont des clés techniques, pas du texte affiché.
 */

/** Doit correspondre exactement au titre du service dans `offerings.ts`. */
export const EVENT_SUBJECT = "Cocktails & Events";

export const autresSujets: Array<{ label: string; categorie: string }> = [
  { label: "Training", categorie: "formation" },
  { label: "Precious guide", categorie: "guide" },
  { label: "Something else", categorie: "autre" },
];

export const eventFields: RequestField[] = [
  {
    name: "typeEvenement",
    label: "Type of event",
    type: "select",
    half: true,
    options: [
      "Wedding",
      "Birthday",
      "Baptism or dowry ceremony",
      "Corporate event",
      "Gala",
      "Baby shower",
      "Graduation",
      "Festival or market",
      "Other celebration",
    ],
    reveal: {
      when: "Other celebration",
      field: {
        name: "autreEvenement",
        label: "Tell us what the event is",
        type: "text",
        half: true,
        placeholder: "Office party, reunion…",
      },
    },
  },
  {
    name: "theme",
    label: "Theme or mood",
    type: "text",
    half: true,
    placeholder: "Colours, style, inspiration…",
  },
  {
    name: "invites",
    label: "Number of guests",
    type: "number",
    half: true,
    placeholder: "50",
  },
  {
    name: "heureDepart",
    label: "Service start time",
    type: "time",
    half: true,
  },
  {
    name: "duree",
    label: "Length of the event",
    type: "text",
    half: true,
    placeholder: "3 hours, all evening…",
  },
  {
    name: "lieu",
    label: "Event address",
    type: "text",
    half: true,
    placeholder: "Venue, street number and name, city",
  },
  {
    name: "facturation",
    label: "Billing address",
    type: "text",
    placeholder: "If different from the event address",
    required: false,
  },
  {
    name: "saveurs",
    label: "What you'd enjoy",
    type: "checkboxes",
    hint: "Tick everything that interests you — we'll build the menu with you from there.",
    required: false,
    options: [
      "Custom fruit cocktail",
      "Ginger juice",
      "Hibiscus flower juice",
      "Fruit cups",
      "Donut bites",
      "Finger foods (mini burgers, mini sandwiches, appetizer platters, cupcakes, ham and cheese croissants…)",
    ],
  },
];
