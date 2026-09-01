import {
  Award,
  Clock,
  Factory,
  Globe,
  Shield,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const aboutStats: { value: string; labelKey: string; icon: LucideIcon }[] = [
  { value: "14+", labelKey: "about.stats.years", icon: Clock },
  { value: "5", labelKey: "about.stats.companies", icon: Factory },
  { value: "4", labelKey: "about.stats.categories", icon: Wrench },
  { value: "30+", labelKey: "about.stats.contractors", icon: Users },
];

export const milestones = ["2014", "2016", "2018", "2020", "2023", "2026"] as const;

export const whyChooseUs: { key: string; icon: LucideIcon }[] = [
  { key: "turkishMachinery", icon: Factory },
  { key: "certifiedStandards", icon: Shield },
  { key: "nationwideFleet", icon: Truck },
  { key: "provenTrack", icon: Award },
  { key: "internationalStandards", icon: Globe },
  { key: "expertTeam", icon: Users },
];
