import {
  Combine,
  Gauge,
  Layers,
  RefreshCw,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Outcome = {
  /** The gain, stated as a result rather than a service. */
  title: string;
  description: string;
  /** The measurable change this shows up as. */
  signal: string;
  icon: LucideIcon;
};

export const outcomes: Outcome[] = [
  {
    title: "Modernise operations",
    description:
      "Replace the systems that limit how the business can operate, without a pause in trading while you do it.",
    signal: "Fewer manual controls, shorter close",
    icon: RefreshCw,
  },
  {
    title: "Automate workflows",
    description:
      "Take the repetitive coordination work out of skilled people's days and put it into systems that do not forget.",
    signal: "Lower cycle time, less rework",
    icon: Workflow,
  },
  {
    title: "Reduce operational complexity",
    description:
      "Fewer systems, fewer interfaces, fewer places for the same fact to be recorded differently.",
    signal: "Fewer integrations, one source of truth",
    icon: Combine,
  },
  {
    title: "Build scalable platforms",
    description:
      "Software designed for the tenth-year load, not the first demo, so growth does not trigger a rebuild.",
    signal: "Cost per transaction falls with scale",
    icon: Layers,
  },
  {
    title: "Connect enterprise systems",
    description:
      "Make the ERP the centre of the estate, with governed contracts between it and everything around it.",
    signal: "Manual bridges removed",
    icon: Gauge,
  },
  {
    title: "Accelerate digital growth",
    description:
      "Ship changes weekly instead of quarterly, because releasing has stopped being an event.",
    signal: "Higher release frequency, lower failure rate",
    icon: TrendingUp,
  },
];
