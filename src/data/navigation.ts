export interface NavLink {
  key: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { key: "nav.home", href: "/" },
  { key: "nav.about", href: "/about" },
  { key: "nav.products", href: "/products" },
  { key: "nav.projects", href: "/projects" },
  { key: "nav.certificates", href: "/certificates" },
  { key: "nav.contact", href: "/contact" },
];
export const navLinksMenu: NavLink[] = [
  { key: "nav.home", href: "/" },
  { key: "nav.products", href: "/products" },
  { key: "nav.certificates", href: "/certificates" },
];

export const footerProductLinks: NavLink[] = [
  {
    key: "categories.hollow-blocks.label",
    href: "/products?category=hollow-blocks",
  },
  {
    key: "categories.solid-bricks.label",
    href: "/products?category=solid-bricks",
  },
  { key: "categories.interlock.label", href: "/products?category=interlock" },
  {
    key: "categories.curbstones.label",
    href: "/products?category=curbstones",
  },
];

export const footerCompanyLinks: NavLink[] = [
  { key: "nav.about", href: "/about" },
  { key: "nav.projects", href: "/projects" },
  { key: "nav.certificates", href: "/certificates" },
  { key: "nav.contact", href: "/contact" },
];

export const quoteFormHref = "/contact#quote-form";
