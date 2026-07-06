const BASE = "/images/contractors";

type ContractorLogo = {
  src: string;
  bg: "white" | "black";
};

export const contractorLogos: Record<string, ContractorLogo> = {
  "Solid Constructions": { src: `${BASE}/solid-constructions.png`, bg: "white" },
  "Hassan Allam Sons": { src: `${BASE}/hassan-allam.png`, bg: "black" },
  "Constructions & Design": { src: `${BASE}/constructions-and-design.jpg`, bg: "white" },
  "Arab Contractors": { src: `${BASE}/arab-contractors.png`, bg: "black" },
  "Mabany Real Estate": { src: `${BASE}/mabany-real-estate.png`, bg: "white" },
  "Concrete Plus": { src: `${BASE}/concrete-plus.webp`, bg: "black" },
  "AlSheafar": { src: `${BASE}/al-sheafar.jpg`, bg: "white" },
  "Detac": { src: `${BASE}/detac.png`, bg: "black" },
  "Rowad": { src: `${BASE}/rowad.png`, bg: "black" },
  "Genza": { src: `${BASE}/ginza.png`, bg: "white" },
  "Redcon": { src: `${BASE}/redcon.png`, bg: "black" },
  "UECC": { src: `${BASE}/uecc.webp`, bg: "black" },
  "AlShams": { src: `${BASE}/alshams.webp`, bg: "black" },
  "Sama for Construction": { src: `${BASE}/sama-for-construction.png`, bg: "black" },
  "Dorra": { src: `${BASE}/dorra.webp`, bg: "black" },
  "Global": { src: `${BASE}/global.jpg`, bg: "black" },
};
