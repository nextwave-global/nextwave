export interface NavLink {
  label: string;
  href: string;
}

/** One list for the header, mobile menu and footer so they always match. */
export const NAV_LINKS: NavLink[] = [
  { label: "Events", href: "/events" },
  { label: "Library", href: "/library" },
  { label: "Careers", href: "/careers" },
  { label: "About", href: "/#about" },
  { label: "Stories", href: "/#testimonials" },
  { label: "Help", href: "/help" },
];

/** Homepage sections (/#about) are never "the current page". */
export function isCurrentPage(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
