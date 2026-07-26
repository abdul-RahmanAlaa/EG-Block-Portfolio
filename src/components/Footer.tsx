import { Link } from "wouter";
import { Mail, Phone, MapPin, Globe, Linkedin, Facebook, Instagram } from "lucide-react";
import { useTranslation } from "react-i18next";
import { contactEmail, phonesNumbers, websiteLabel, websiteUrl } from "@/data/contacts";
import { footerCompanyLinks, footerProductLinks } from "@/data/navigation";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" data-testid="nav-logo" className="mb-4 block">
              <img className="h-16" src="/logo.png" alt="logo" />
            </Link>

            <p className="text-sm leading-[1.8] mb-6 font-body">{t("footer.tagline")}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Globe size={14} />
              <a href={websiteUrl} className="hover:text-primary transition-colors" data-testid="footer-website">
                {websiteLabel}
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-semibold text-white text-lg uppercase tracking-wider mb-5">{t("footer.products")}</h3>
            <ul className="space-y-3">
              {footerProductLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm hover:text-primary transition-colors cursor-pointer flex items-center gap-2 group" data-testid={`footer-product-${link.href}`}>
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
            <h3 className="font-heading font-semibold text-white text-lg uppercase tracking-wider mb-5">{t("footer.company")}</h3>
            <ul className="space-y-3">
              {footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm hover:text-primary transition-colors cursor-pointer flex items-center gap-2 group" data-testid={`footer-link-${link.href.replace("/", "")}`}>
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
            <h3 className=" font-heading font-semibold text-white text-lg uppercase tracking-wider mb-5">{t("footer.contact")}</h3>
            <ul className="grid gap-4">
              <li>
                <a href={`mailto:${contactEmail}`} className="flex items-start gap-3 text-sm hover:text-primary transition-colors" data-testid="footer-email">
                  <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                  {contactEmail}
                </a>
              </li>
              {phonesNumbers.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-start gap-3 text-sm hover:text-primary transition-colors" data-testid="footer-phone">
                    <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                    <span dir="ltr">{phone}</span>
                  </a>
                </li>
              ))}

              <a 
                target="_blank" 
                href="https://www.google.com/maps/place/EG+Block+For+Cement+Products/@30.1417274,31.7518475,717m/data=!3m2!1e3!4b1!4m6!3m5!1s0xa0635830890232bd:0xc8f2980dfc87deef!8m2!3d30.1417228!4d31.7544224!16s%2Fg%2F11tsr2dm2h!5m1!1e1!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDcxMi4wIKXMDSoASAFQAw%3D%3D">
                <li>
                  <div className="hover:text-primary flex items-start gap-3 text-sm" data-testid="footer-address">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                    <span>{t("contact.locations.badr.address")}</span>
                  </div>
                </li>
              </a>
              <a
                target="_blank"
                href="https://www.google.com/maps/place/33R5%2B3RM,+Kerdasa,+Giza+Governorate+3651632/@30.090387,31.0594905,225m/data=!3m1!1e3!4m5!3m4!1s0x14585ca4ace58833:0xe518373c68b67b7a!8m2!3d30.0902125!4d31.0595469?hl=en&entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D">
                <li>
                  <div className="hover:text-primary flex items-start gap-3 text-sm" data-testid="footer-address">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                    <span>{t("contact.locations.giza.address")}</span>
                  </div>
                </li>
              </a>
            </ul>
          </div>
        </div>
        <div className="flex items-center gap-4 mb-8">
          <a href="https://www.linkedin.com/company/egblock/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-6 h-6 hover:text-[#0A66C2] cursor-pointer " />
          </a>
          <a href="https://www.facebook.com/egblock/" target="_blank" rel="noopener noreferrer">
            <Facebook className="w-6 h-6 hover:text-[#0A66C2] cursor-pointer " />
          </a>
          <a href="https://www.instagram.com/egblock/" target="_blank" rel="noopener noreferrer">
            <Instagram className="w-6 h-6 hover:text-[#0A66C2] cursor-pointer " />
          </a>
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
