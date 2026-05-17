import {
  Award,
  CheckCircle2,
  FileCheck,
  FlaskConical,
  Microscope,
  Shield,
  type LucideIcon,
} from "lucide-react";

export const certMeta: { id: string; icon: LucideIcon }[] = [
  { id: "cert-1", icon: FileCheck },
  { id: "cert-2", icon: Microscope },
  { id: "cert-3", icon: FlaskConical },
  { id: "cert-4", icon: Award },
];

export const qualityBadges = [
  {
    labelKey: "badges.egyptianStandards",
    codeKey: "badges.perBatch",
    code: "ES 1292-2015",
  },
  { labelKey: "badges.qualityTested", codeKey: "badges.perBatch" },
  { labelKey: "badges.certifiedMaterials", codeKey: "badges.portlandCement" },
  {
    labelKey: "badges.productionCertified",
    codeKey: "badges.turkishMachinery",
  },
] as const;

export const promiseItems: {
  icon: LucideIcon;
  label: string;
  descKey: string;
}[] = [
  { icon: Shield, label: "100%", descKey: "batchCoverage" },
  { icon: CheckCircle2, label: "ES", descKey: "certifiedLabel" },
  { icon: FlaskConical, label: "LAB", descKey: "labFacility" },
  { icon: Award, label: "28", descKey: "cureTime" },
];

export const testingMatrixColumns = [
  "parameter",
  "method",
  "frequency",
  "requirement",
] as const;
