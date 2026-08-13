import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Youtube, Facebook, Instagram, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { contactEmail, phonesNumbers } from "@/data/contacts";
import { footerCompanyLinks, footerProductLinks, navLinks, navLinksMenu } from "@/data/navigation";

const locations = [
  {
    translationKey: "contact.locations.badr.address",
    href: "https://www.google.com/maps/place/EG+Block+For+Cement+Products/@30.1417274,31.7518475,717m/data=!3m2!1e3!4b1!4m6!3m5!1s0xa0635830890232bd:0xc8f2980dfc87deef!8m2!3d30.1417228!4d31.7544224!16s%2Fg%2F11tsr2dm2h",
  },
  {
    translationKey: "contact.locations.giza.address",
    href: "https://www.google.com/maps/place/33R5%2B3RM,+Kerdasa,+Giza+Governorate+3651632/@30.090387,31.0594905,225m/data=!3m1!1e3!4m5!3m4!1s0x14585ca4ace58833:0xe518373c68b67b7a!8m2!3d30.0902125!4d31.0595469",
  },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/egblock/", Icon: Linkedin },
  // { label: "YouTube", href: "https://www.youtube.com/@egblock", Icon: Youtube },
  { label: "Facebook", href: "https://www.facebook.com/egblock/", Icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/egblock/", Icon: Instagram },
  { label: "WhatsApp", href: "https://wa.me/201116477771", Icon: MessageCircle },
];

export default function Footer() {
  const { t } = useTranslation();

  const linkClassName = "group flex items-start gap-3 text-[0.95rem] text-gray-300 transition-colors hover:text-white";

  return (
    <footer className="border-t border-gray-800 bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1  sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[1.75fr_repeat(3,1fr)] lg:gap-x-12 xl:gap-x-16">
          <div className="sm:col-span-2 lg:col-span-1 lg:border-e lg:border-gray-700 lg:pe-10 xl:pe-12 ">
            <Link href="/" data-testid="footer-logo" className="inline-block">
              <img className="h-16 w-auto" src="/logo.png" alt="EG Block" />
            </Link>
            <div className="mt-7 space-y-4">
              {locations.map((location) => (
                <a key={location.translationKey} href={location.href} target="_blank" rel="noopener noreferrer" className={linkClassName} data-testid={`footer-${location.translationKey.includes("badr") ? "badr" : "giza"}-address`}>
                  <MapPin size={21} className="mt-0.5 shrink-0 text-primary" />
                  <span>{t(location.translationKey)}</span>
                </a>
              ))}
              <div className="flex items-start gap-3 text-[0.95rem] text-gray-300">
                <Phone size={21} className="mt-0.5 shrink-0 text-primary" />
                <div className="flex flex-wrap items-center gap-y-1">
                  {phonesNumbers.map((phone) => (
                    <span key={phone} className="inline-flex items-center whitespace-nowrap">
                      <a href={`tel:${phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white" data-testid={`footer-phone-${phone.replace(/\s/g, "")}`}>
                        <span dir="ltr">{phone}</span>
                      </a>
                      <span className="mx-2 text-gray-600" aria-hidden="true">
                        |
                      </span>
                    </span>
                  ))}
                </div>
              </div>
              <a href={`mailto:${contactEmail}`} className={linkClassName} data-testid="footer-email">
                <Mail size={21} className="mt-0.5 shrink-0 text-primary" />
                <span>{contactEmail}</span>
              </a>
            </div>

            <div className="mt-7  flex-wrap hidden lg:flex  items-center gap-3 border-s border-gray-700 ps-4" aria-label="Social media">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center border border-gray-600 text-gray-200 transition-colors hover:border-primary hover:bg-primary hover:text-white">
                  <Icon size={23} strokeWidth={1.9} />
                </a>
              ))}
            </div>
          </div>

          <FooterLinks title={t("footer.menu")} links={navLinksMenu} t={t} />
          <FooterLinks title={t("footer.company")} links={footerCompanyLinks} t={t} />
          <FooterLinks title={t("footer.products")} links={footerProductLinks} t={t} />
          <div className="mt-7  flex flex-wrap lg:hidden  items-center gap-3 border-s border-gray-700 ps-4" aria-label="Social media">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-11 items-center justify-center border border-gray-600 text-gray-200 transition-colors hover:border-primary hover:bg-primary hover:text-white">
                <Icon size={23} strokeWidth={1.9} />
              </a>
            ))}
          </div>
          <div className="h-px bg-gray-700 col-span-full">
            <div className="bg-gray-900 h-px w-[16svw]"></div>
          </div>
        </div>

        <div className="mt-5  pt-2 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} EG Block. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links, t }: { title: string; links: { key: string; href: string }[]; t: (key: string) => string }) {
  return (
    <div>
      <div className=" mt-10 inline-block border-b-2 border-primary pb-2">
        <h2 className="font-heading text-4xl font-bold text-white">{title}</h2>
      </div>
      <ul className="mt-7 space-y-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>
              <span className="group inline-flex cursor-pointer items-center gap-2 text-base text-gray-300 transition-colors hover:text-white" data-testid={`footer-link-${link.href.replace(/[^a-z0-9]/gi, "-")}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
                {t(link.key)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
