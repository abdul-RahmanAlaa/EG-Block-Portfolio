const BASE = "/images/contractors";

type ContractorLogo = {
  src: string;
  bg: "white" | "black";
};

export const contractorLogos: Record<string, ContractorLogo> = {
  "Palm hills": { src: `${BASE}/palmhills.png`, bg: "white" },
  "Solid Constructions": { src: `${BASE}/solid-constructions.png`, bg: "white" },
  "Hassan Allam Sons": { src: `${BASE}/hassan-allam.png`, bg: "black" },
  "Emaar": { src: `${BASE}/emaar.png`, bg: "white" },
  "Sodic": { src: `${BASE}/sodic.png`, bg: "white" },
  "Constructions & Design": { src: `${BASE}/constructions-and-design.png`, bg: "white" },
  "Arab Contractors": { src: `${BASE}/arab-contractors.png`, bg: "black" },
  "Mabany Real Estate": { src: `${BASE}/mabany-real-estate.png`, bg: "white" },
  "Concrete Plus": { src: `${BASE}/concrete-plus.png`, bg: "black" },
  "AlSheafar": { src: `${BASE}/al-sheafar.png`, bg: "white" },
  "Detac": { src: `${BASE}/detac.png`, bg: "black" },
  "Rowad": { src: `${BASE}/rowad.png`, bg: "white" },
  "Genza": { src: `${BASE}/ginza.png`, bg: "white" },
  "Redcon": { src: `${BASE}/redcon.png`, bg: "black" },
  "UECC": { src: `${BASE}/uecc.png`, bg: "black" },
  "AlShams": { src: `${BASE}/alshams.png`, bg: "white" },
  "Sama for Construction": { src: `${BASE}/sama-for-construction.png`, bg: "white" },
  "Dorra": { src: `${BASE}/dorra.png`, bg: "black" },
  "Global": { src: `${BASE}/global.png`, bg: "black" },
  "NEWGIZA": { src: `${BASE}/newgiza.png`, bg: "black" },
  "CCC": { src: `${BASE}/ccc.png`, bg: "white" },
};
