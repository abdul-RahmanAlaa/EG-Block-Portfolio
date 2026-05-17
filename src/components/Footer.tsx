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
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 flex items-center justify-center rotate-12">
                <span className="text-white font-display font-black text-sm -rotate-12">
                  EG
                </span>
              </div>
              <span className="font-display font-black text-2xl text-white tracking-tight">
                EG <span className="text-orange-500">BLOCK</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Globe size={14} />
              <a
                href="http://www.egblock.co"
                className="hover:text-orange-500 transition-colors"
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
                      className="text-sm hover:text-orange-500 transition-colors cursor-pointer flex items-center gap-2 group"
                      data-testid={`footer-product-${link.href}`}
                    >
                      <span className="w-1 h-1 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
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
                      className="text-sm hover:text-orange-500 transition-colors cursor-pointer flex items-center gap-2 group"
                      data-testid={`footer-link-${link.href.replace("/", "")}`}
                    >
                      <span className="w-1 h-1 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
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
                  className="flex items-start gap-3 text-sm hover:text-orange-500 transition-colors"
                  data-testid="footer-email"
                >
                  <Mail size={15} className="mt-0.5 shrink-0 text-orange-500" />
                  info@egblock.com
                </a>
              </li>
              <li>
                <a
                  href="tel:01009787330"
                  className="flex items-start gap-3 text-sm hover:text-orange-500 transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone
                    size={15}
                    className="mt-0.5 shrink-0 text-orange-500"
                  />
                  <span>
                    010 0978 7330
                    <br />
                    011 1647 7771
                    <br />
                    011 8555 420
                  </span>
                </a>
              </li>
              <li>
                <div
                  className="flex items-start gap-3 text-sm"
                  data-testid="footer-address"
                >
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-orange-500"
                  />
                  <span>
                    13 Abd Elhamid Lotfy St,
                    <br />
                    Nasr City, Cairo
                  </span>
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
