import { FAQ_PAGES } from "@/config/faq";

type NavItem = { href: string; label: string };
type NavSection = { label: string; items: NavItem[] };

function links(...pages: (keyof typeof FAQ_PAGES)[]): NavItem[] {
  return pages.map((page) => ({
    href: `/${page}`,
    label: FAQ_PAGES[page].title,
  }));
}

export const navSections: NavSection[] = [
  {
    label: "General",
    items: [{ href: "/", label: "Home" }, ...links("getting-started")],
  },
  {
    label: "Support",
    items: links("common-errors", "multiplayer", "how-to-get-help"),
  },
  {
    label: "Tools & Mods",
    items: links("liberator", "heated-metal", "cheat-engine"),
  },
  { label: "Community", items: links("extended-rules", "staff") },
];

export const navItems = navSections.flatMap((section) => section.items);

export function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}
