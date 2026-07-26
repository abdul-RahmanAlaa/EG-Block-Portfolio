const BASE = "/images/contractors";

type ContractorLogo = {
  src: string;
  bg: "white" | "black";
};

export const contractorLogos: Record<string, ContractorLogo> = {
  "Palm hills": { src: `${BASE}/palmhills.webp`, bg: "white" },
  "NEWGIZA": { src: `${BASE}/newgiza.webp`, bg: "black" },
  "Emaar": { src: `${BASE}/emaar.webp`, bg: "white" },
  "Hassan Allam Sons": { src: `${BASE}/hassan-allam.webp`, bg: "black" },
  "Sodic": { src: `${BASE}/sodic.webp`, bg: "white" },
  "Constructions & Design": { src: `${BASE}/constructions-and-design.webp`, bg: "white" },
  "Arab Contractors": { src: `${BASE}/arab-contractors.webp`, bg: "black" },
  "Mabany Real Estate": { src: `${BASE}/mabany-real-estate.webp`, bg: "white" },
  "Concrete Plus": { src: `${BASE}/concrete-plus.webp`, bg: "black" },
  "AlSheafar": { src: `${BASE}/al-sheafar.webp`, bg: "white" },
  "Detac": { src: `${BASE}/detac.webp`, bg: "black" },
  "Rowad": { src: `${BASE}/rowad.webp`, bg: "white" },
  "Genza": { src: `${BASE}/ginza.webp`, bg: "white" },
  "Redcon": { src: `${BASE}/redcon.webp`, bg: "black" },
  "UECC": { src: `${BASE}/uecc.webp`, bg: "black" },
  "AlShams": { src: `${BASE}/alshams.webp`, bg: "white" },
  "Sama for Construction": { src: `${BASE}/sama-for-construction.webp`, bg: "white" },
  "Dorra": { src: `${BASE}/dorra.webp`, bg: "black" },
  "Global": { src: `${BASE}/global.webp`, bg: "black" },
  "CCC": { src: `${BASE}/ccc.webp`, bg: "white" },
  "Cmc": { src: `${BASE}/cmc.webp`, bg: "white" },
  "Kharafi": { src: `${BASE}/kharafi.webp`, bg: "white" },
  "Tawheed": { src: `${BASE}/tawheed.webp`, bg: "white" },
  "Tectra": { src: `${BASE}/tectra.webp`, bg: "white" },
  "Solid Constructions": { src: `${BASE}/solid-constructions.webp`, bg: "white" },

};
