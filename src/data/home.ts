import { Award, Factory, Shield, Truck, type LucideIcon } from "lucide-react";

export const categoryGradient: Record<string, string> = {
  "hollow-blocks": "from-slate-700 to-slate-900",
  "solid-bricks": "from-stone-600 to-stone-800",
  interlock: "from-zinc-600 to-zinc-900",
  curbstones: "from-neutral-600 to-neutral-900",
};

export const homeStatKeys = [
  "years",
  "companies",
  "contractors",
  "standards",
] as const;

export const homeWhyUs: { key: string; icon: LucideIcon }[] = [
  { key: "certifiedQuality", icon: Shield },
  { key: "turkishMachinery", icon: Factory },
  { key: "nationwideDelivery", icon: Truck },
  { key: "trustedByLeaders", icon: Award },
];

export const featuredClientNames = [
  "Hassan Allam Sons",
  "Arab Contractors",
  "Solid Constructions",
  "Concrete Plus",
  "Redcon",
  "Dorra",
  "Mabany Real Estate",
  "UECC",
  "Rowad",
  "Global",
];
