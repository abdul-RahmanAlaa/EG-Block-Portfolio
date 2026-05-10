import { Link } from "wouter";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

const productLinks = [
  { label: "Hollow Blocks", href: "/products?category=hollow-blocks" },
  { label: "Solid Bricks", href: "/products?category=solid-bricks" },
  { label: "Interlock Pavers", href: "/products?category=interlock" },
  { label: "Curbstones", href: "/products?category=curbstones" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Delivered Projects", href: "/projects" },
  { label: "Certificates", href: "/certificates" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0d1420] text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 flex items-center justify-center rotate-12">
                <span className="text-white font-display font-black text-sm -rotate-12">EG</span>
              </div>
              <span className="font-display font-black text-2xl text-white tracking-tight">
                EG <span className="text-orange-500">BLOCK</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Egypt's premier construction materials manufacturer. Built on a foundation of quality, innovation, and trust since our founding.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Globe size={14} />
              <a href="http://www.egblock.co" className="hover:text-orange-500 transition-colors" data-testid="footer-website">
                www.egblock.co
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-display font-bold text-white text-lg uppercase tracking-wider mb-5">Products</h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm hover:text-orange-500 transition-colors cursor-pointer flex items-center gap-2 group" data-testid={`footer-product-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="w-1 h-1 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display font-bold text-white text-lg uppercase tracking-wider mb-5">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm hover:text-orange-500 transition-colors cursor-pointer flex items-center gap-2 group" data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="w-1 h-1 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-white text-lg uppercase tracking-wider mb-5">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:info@egblock.com" className="flex items-start gap-3 text-sm hover:text-orange-500 transition-colors group" data-testid="footer-email">
                  <Mail size={15} className="mt-0.5 shrink-0 text-orange-500" />
                  info@egblock.com
                </a>
              </li>
              <li>
                <a href="tel:01009787330" className="flex items-start gap-3 text-sm hover:text-orange-500 transition-colors" data-testid="footer-phone">
                  <Phone size={15} className="mt-0.5 shrink-0 text-orange-500" />
                  <span>
                    010 0978 7330<br />
                    011 1647 7771<br />
                    011 8555 420
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm" data-testid="footer-address">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-orange-500" />
                  <span>
                    13 Abd Elhamid Lotfy St,<br />
                    Nasr City, Cairo
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} EG Block. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Egyptian Standards (1292-2015) Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
