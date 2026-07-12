import type { LucideIcon } from "lucide-react"
import {
  Clock,
  ShoppingBag,
  Repeat,
  Rocket,
  TrendingUp,
  Briefcase,
} from "lucide-react"

export interface ToolMeta {
  id: string
  path: string
  title: string
  shortTitle: string
  description: string
  icon: LucideIcon
  accent: "coral" | "teal" | "champagne"
  seoKeywords: string[]
}

export const tools: ToolMeta[] = [
  {
    id: "true-hourly",
    path: "/tools/true-hourly",
    title: "True Hourly Rate",
    shortTitle: "True Rate",
    description:
      "Uncover your real hourly wage after taxes, commute, breaks, benefits, and work expenses.",
    icon: Clock,
    accent: "coral",
    seoKeywords: ["true hourly rate calculator", "real hourly wage"],
  },
  {
    id: "purchase-converter",
    path: "/tools/purchase-converter",
    title: "Purchase → Hours",
    shortTitle: "Purchases",
    description:
      "Convert any price tag into hours of your life. The smartest way to decide if something is worth it.",
    icon: ShoppingBag,
    accent: "teal",
    seoKeywords: ["price in hours calculator", "is it worth it calculator"],
  },
  {
    id: "subscription-drain",
    path: "/tools/subscription-drain",
    title: "Subscription Drain",
    shortTitle: "Subs",
    description:
      "Audit every recurring charge as hours-per-year. Spot the silent drains on your time-wealth.",
    icon: Repeat,
    accent: "champagne",
    seoKeywords: ["subscription cost calculator", "subscription audit tool"],
  },
  {
    id: "side-hustle",
    path: "/tools/side-hustle",
    title: "Side Hustle Break-Even",
    shortTitle: "Side Hustle",
    description:
      "See when a side project actually pays — including the opportunity cost of your free hours.",
    icon: Rocket,
    accent: "coral",
    seoKeywords: ["side hustle calculator", "break even side business"],
  },
  {
    id: "raise-simulator",
    path: "/tools/raise-simulator",
    title: "Raise Impact Simulator",
    shortTitle: "Raises",
    description:
      "Translate a raise into take-home cash, hours of life, and real-world luxuries it buys.",
    icon: TrendingUp,
    accent: "teal",
    seoKeywords: ["raise calculator", "salary increase calculator"],
  },
  {
    id: "freelance-lab",
    path: "/tools/freelance-lab",
    title: "Freelance Rate Lab",
    shortTitle: "Freelance",
    description:
      "Reverse-engineer the hourly, day, and project rates that fund the life you actually want.",
    icon: Briefcase,
    accent: "champagne",
    seoKeywords: ["freelance rate calculator", "how to price freelance work"],
  },
]

export function getTool(id: string) {
  return tools.find((t) => t.id === id)
}
