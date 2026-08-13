export const contactEmail = "info@egblock.co";
export const websiteUrl = "http://www.egblock.co";
export const websiteLabel = "www.egblock.co";

export const phonesNumbers = [
  "+2011 1647 7771",
  // "010 5555 1088",
  // "010 5555 1077",
  "+2010 4054 7777",
  "+2010 5555 1022",
  "+2010 5555 1033",
  // "011 1647 7771",
];

export const quickContactPhone = "011 1647 7771";

export const contactFormFields = [
  {
    name: "name",
    labelKey: "contact.form.name",
    placeholderKey: "contact.form.namePlaceholder",
    type: "text",
  },
  {
    name: "phone",
    labelKey: "contact.form.phone",
    placeholderKey: "contact.form.phonePlaceholder",
    type: "tel",
  },
  {
    name: "email",
    labelKey: "contact.form.email",
    placeholderKey: "contact.form.emailPlaceholder",
    type: "email",
  },
] as const;

export const contactLocations = [
  { id: "hq", type: "headOffice", badge: "HQ" },
  { id: "badr", type: "factory", badge: "FAC" },
  { id: "giza", type: "factory", badge: "FAC" },
] as const;

export default phonesNumbers;
