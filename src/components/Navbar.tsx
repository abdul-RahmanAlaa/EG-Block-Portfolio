import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronRight, Languages } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  const isAr = i18n.language === "ar";

  const navLinks = [
    { key: "nav.home", href: "/" },
    { key: "nav.about", href: "/about" },
    { key: "nav.products", href: "/products" },
    { key: "nav.projects", href: "/projects" },
    { key: "nav.certificates", href: "/certificates" },
    { key: "nav.contact", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isHome = location === "/";

  const toggleLang = () => {
    i18n.changeLanguage(isAr ? "en" : "ar");
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-gray-900 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" data-testid="nav-logo">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-8 h-8 bg-orange-500 flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-300">
                <span className="text-white font-display font-black text-sm -rotate-12 group-hover:rotate-0 transition-transform duration-300">
                  EG
                </span>
              </div>
              <span className="font-display font-black text-2xl text-white tracking-tight">
                EG <span className="text-orange-500">BLOCK</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            data-testid="desktop-nav"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                    location === link.href
                      ? "text-orange-500"
                      : "text-gray-300 hover:text-white"
                  }`}
                  data-testid={`nav-link-${link.href.replace("/", "") || "home"}`}
                >
                  {t(link.key)}
                </span>
              </Link>
            ))}
          </nav>

          {/* Desktop right controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-600 hover:border-orange-500 text-gray-300 hover:text-orange-500 transition-all duration-200 text-xs font-bold uppercase tracking-wider"
              data-testid="lang-toggle"
              aria-label="Switch language"
            >
              <Languages size={13} />
              {isAr ? "EN" : "AR"}
            </button>
            <Link href="/contact">
              <button
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 font-display font-bold uppercase tracking-wider text-sm transition-all duration-200 hover:gap-3 group"
                data-testid="nav-cta-button"
              >
                {t("nav.getQuote")}
                <ChevronRight
                  size={16}
                  className="group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1  transition-transform"
                />
              </button>
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="text-gray-300 hover:text-orange-500 transition-colors text-xs font-bold uppercase border border-gray-600 hover:border-orange-500 px-2 py-1"
              data-testid="lang-toggle-mobile"
            >
              {isAr ? "EN" : "AR"}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-2 hover:text-orange-500 transition-colors"
              data-testid="nav-hamburger"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-brand-dark border-t border-gray-700/50 transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-100 opacity-100" : "max-h-0 opacity-0"
        }`}
        data-testid="mobile-menu"
      >
        <nav className="px-4 pt-2 pb-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`block px-4 py-3 font-display font-bold uppercase tracking-wider text-sm border-s-2 transition-all duration-200 cursor-pointer ${
                  location === link.href
                    ? "text-orange-500 border-orange-500 bg-orange-500/5 ps-6"
                    : "text-gray-300 border-transparent hover:text-white hover:border-gray-500 hover:ps-6"
                }`}
                data-testid={`mobile-nav-link-${link.href.replace("/", "") || "home"}`}
              >
                {t(link.key)}
              </span>
            </Link>
          ))}
          <Link href="/contact">
            <button
              className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 font-display font-bold uppercase tracking-wider text-sm transition-colors duration-200"
              data-testid="mobile-nav-cta"
            >
              {t("nav.getQuote")}
            </button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
