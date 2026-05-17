import { Link } from "wouter";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  const productLinks = [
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

  const companyLinks = [
    { key: "nav.about", href: "/about" },
    { key: "nav.projects", href: "/projects" },
    { key: "nav.certificates", href: "/certificates" },
    { key: "nav.contact", href: "/contact" },
  ];

  return (
    <footer className="bg-brand-dark text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" data-testid="nav-logo" className="mb-4 block">
              <img className="h-16" src="/logo.png" alt="logo" />
            </Link>

            <p className="text-sm leading-relaxed mb-6">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Globe size={14} />
              <a
                href="http://www.egblock.co"
                className="hover:text-primary transition-colors"
                data-testid="footer-website"
              >
                www.egblock.co
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-display font-bold text-white text-lg uppercase tracking-wider mb-5">
              {t("footer.products")}
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm hover:text-primary transition-colors cursor-pointer flex items-center gap-2 group"
                      data-testid={`footer-product-${link.href}`}
                    >
                      <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      {t(link.key)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display font-bold text-white text-lg uppercase tracking-wider mb-5">
              {t("footer.company")}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm hover:text-primary transition-colors cursor-pointer flex items-center gap-2 group"
                      data-testid={`footer-link-${link.href.replace("/", "")}`}
                    >
                      <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      {t(link.key)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-white text-lg uppercase tracking-wider mb-5">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@egblock.com"
                  className="flex items-start gap-3 text-sm hover:text-primary transition-colors"
                  data-testid="footer-email"
                >
                  <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                  info@egblock.com
                </a>
              </li>

              <li>
                <a
                  href="tel:01116477771"
                  className="flex items-start gap-3 text-sm hover:text-primary transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                  <span dir="ltr">011 1647 7771</span>
                </a>
              </li>

              <li>
                <a
                  href="tel:01271029010"
                  className="flex items-start gap-3 text-sm hover:text-primary transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                  <span dir="ltr">012 7102 9010</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:01011115787"
                  className="flex items-start gap-3 text-sm hover:text-primary transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                  <span dir="ltr">010 1111 5787</span>
                </a>
              </li>

              <li>
                <div
                  className="flex items-start gap-3 text-sm"
                  data-testid="footer-address"
                >
                  <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                  <span>{t("contact.locations.hq.address")}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} EG Block. {t("footer.rights")}
          </p>
          <p className="text-xs text-gray-600">{t("footer.certified")}</p>
        </div>
      </div>
    </footer>
  );
}
