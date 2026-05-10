import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Certificates", href: "/certificates" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isHome = location === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-[#111827] shadow-lg shadow-black/20"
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
          <nav className="hidden lg:flex items-center gap-1" data-testid="desktop-nav">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                    location === link.href
                      ? "text-orange-500"
                      : "text-gray-300 hover:text-white"
                  }`}
                  data-testid={`nav-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact">
              <button
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 font-display font-bold uppercase tracking-wider text-sm transition-all duration-200 hover:gap-3 group"
                data-testid="nav-cta-button"
              >
                Get a Quote
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2 hover:text-orange-500 transition-colors"
            data-testid="nav-hamburger"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[#0d1420] border-t border-gray-700/50 transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
        data-testid="mobile-menu"
      >
        <nav className="px-4 pt-2 pb-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`block px-4 py-3 font-display font-bold uppercase tracking-wider text-sm border-l-2 transition-all duration-200 cursor-pointer ${
                  location === link.href
                    ? "text-orange-500 border-orange-500 bg-orange-500/5 pl-6"
                    : "text-gray-300 border-transparent hover:text-white hover:border-gray-500 hover:pl-6"
                }`}
                data-testid={`mobile-nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <Link href="/contact">
            <button
              className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 font-display font-bold uppercase tracking-wider text-sm transition-colors duration-200"
              data-testid="mobile-nav-cta"
            >
              Get a Quote
            </button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
