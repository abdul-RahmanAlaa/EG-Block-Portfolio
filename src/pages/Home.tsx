import { Link } from "wouter";
import {
  ArrowRight,
  ChevronRight,
  Shield,
  Truck,
  Award,
  Factory,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { categories, featuredProducts, categorySymbol } from "@/data/products";
import { categoryImages } from "@/data/images";
import SectionIntro from "@/components/SectionIntro";
import StatsBar from "@/components/StatsBar";
import ProductCard from "@/components/ProductCard";

const categoryGradient: Record<string, string> = {
  "hollow-blocks": "from-slate-700 to-slate-900",
  "solid-bricks": "from-stone-600 to-stone-800",
  interlock: "from-zinc-600 to-zinc-900",
  curbstones: "from-neutral-600 to-neutral-900",
};

export default function Home() {
  const { t } = useTranslation();

  const heroStats = [
    { value: t("home.stats.years.value"), label: t("home.stats.years.label") },
    {
      value: t("home.stats.companies.value"),
      label: t("home.stats.companies.label"),
    },
    {
      value: t("home.stats.contractors.value"),
      label: t("home.stats.contractors.label"),
    },
    {
      value: t("home.stats.standards.value"),
      label: t("home.stats.standards.label"),
    },
  ];

  const whyUs = [
    {
      icon: Shield,
      title: t("home.whyUs.certifiedQuality.title"),
      desc: t("home.whyUs.certifiedQuality.desc"),
    },
    {
      icon: Factory,
      title: t("home.whyUs.turkishMachinery.title"),
      desc: t("home.whyUs.turkishMachinery.desc"),
    },
    {
      icon: Truck,
      title: t("home.whyUs.nationwideDelivery.title"),
      desc: t("home.whyUs.nationwideDelivery.desc"),
    },
    {
      icon: Award,
      title: t("home.whyUs.trustedByLeaders.title"),
      desc: t("home.whyUs.trustedByLeaders.desc"),
    },
  ];

  const clientNames = [
    "Hassan Allam Sons",
    "Arab Contractors",
    "Solid Constructions",
    "Concrete Plus",
    "Redcon",
    "Dorra",
    "Mabany Real Estate",
    "UECC",
    "Rowad",
    "Global",
  ];

  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center pt-16"
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-brand-dark" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 inset-e-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 inset-s-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 overflow-hidden opacity-5">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-primary"
              style={{
                width: "2px",
                height: "200%",
                left: `${i * 10}%`,
                top: "-50%",
                transform: "rotate(-20deg)",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-5xl">
            <div className="flex items-center gap-3 mb-6    ">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-display font-bold uppercase tracking-[0.3em] text-sm">
                {t("home.hero.tag")}
              </span>
            </div>
            <h1
              className="font-display font-black text-5xl sm:text-7xl lg:text-8xl text-white leading-none uppercase tracking-tight mb-6"
              data-testid="hero-heading"
            >
              <span className="block">{t("home.hero.line1")}</span>
              <span className="text-primary block">{t("home.hero.line2")}</span>
              <span className="mt-4 block">{t("home.hero.line3")}</span>
            </h1>
            <p
              className="text-gray-400 text-lg lg:text-xl max-w-2xl mb-10 leading-relaxed"
              data-testid="hero-description"
            >
              {t("home.hero.description")}
            </p>
            <div
              className="flex flex-col sm:flex-row gap-4"
              data-testid="hero-cta"
            >
              <Link href="/products">
                <button
                  className="flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 font-display font-bold uppercase tracking-wider text-base transition-all duration-200 group"
                  data-testid="hero-btn-products"
                >
                  {t("home.hero.btnProducts")}{" "}
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 rtl:rotate-180 transition-transform"
                  />
                </button>
              </Link>
              <Link href="/contact">
                <button
                  className="flex items-center justify-center gap-3 border-2 border-gray-600 hover:border-primary text-white px-8 py-4 font-display font-bold uppercase tracking-wider text-base transition-all duration-200 group"
                  data-testid="hero-btn-contact"
                >
                  {t("home.hero.btnContact")}{" "}
                  <ChevronRight
                    size={18}
                    className="group-hover:translate-x-1 rtl:rotate-180 transition-transform"
                  />
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <div className="w-px h-12 bg-linear-to-b from-transparent to-primary/50" />
          <span className="text-xs uppercase tracking-widest">
            {t("home.hero.scroll")}
          </span>
        </div>
      </section>

      {/* STATS */}
      <StatsBar stats={heroStats} testId="stats-section" />

      {/* INTRO */}
      <section className="bg-white py-20 lg:py-28" data-testid="intro-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionIntro
                tag={t("home.intro.tag")}
                title={
                  <>
                    {t("home.intro.title1")}{" "}
                    <span className="text-primary">
                      {t("home.intro.title2")}
                    </span>
                  </>
                }
                centered={false}
                className="mb-6"
              />
              <p className="text-gray-600 text-base leading-relaxed mb-4">
                {t("home.intro.body1")}
              </p>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                {t("home.intro.body2")}
              </p>
              <Link href="/about">
                <button
                  className="flex items-center gap-3 text-primary font-display font-bold uppercase tracking-wider text-sm hover:gap-5 transition-all duration-200 group  "
                  data-testid="intro-learn-more"
                >
                  {t("home.intro.cta")}{" "}
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 rtl:rotate-180 transition-transform"
                  />
                </button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-gray-50 border border-gray-100 p-6 group hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                  data-testid={`why-us-card`}
                >
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <Icon
                      size={20}
                      className="text-primary group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-lg uppercase mb-2">
                    {title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section
        className="bg-gray-900 py-20 lg:py-28"
        data-testid="categories-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            tag={t("home.categories.tag")}
            title={t("home.categories.title")}
            dark
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/products?category=${cat.id}`}>
                <div
                  className={`relative overflow-hidden bg-linear-to-b ${categoryGradient[cat.id]} p-8 cursor-pointer group hover:-translate-y-1 transition-all duration-300 hover:border-primary/50 border border-white/10 min-h-60 flex flex-col justify-between`}
                  data-testid={`category-card-${cat.id}`}
                >
                  {categoryImages[cat.id] && (
                    <img
                      src={categoryImages[cat.id]}
                      alt={t(`categories.${cat.id}.label`)}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                  )}
                  <div className="relative z-10">
                    <div className="text-4xl mb-4 text-primary/60 group-hover:text-primary transition-colors">
                      {categorySymbol[cat.id]}
                    </div>
                    <h3 className="font-display font-black text-2xl text-white uppercase mb-3">
                      {t(`categories.${cat.id}.label`)}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {t(`categories.${cat.id}.description`)}
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 flex items-center gap-2 text-primary font-display font-bold uppercase text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300  ">
                    {t("home.categories.viewProducts")}{" "}
                    <ArrowRight size={12} className="rtl:rotate-180" />
                  </div>
                  <div className="absolute bottom-0 inset-s-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section
        className="bg-gray-50 py-20 lg:py-28"
        data-testid="featured-products-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <SectionIntro
              tag={t("home.featured.tag")}
              title={t("home.featured.title")}
              centered={false}
              className="mb-0"
            />
            <Link href="/products">
              <button
                className="flex items-center gap-2 text-sm font-display font-bold uppercase tracking-wider text-gray-500 hover:text-primary transition-colors group  "
                data-testid="view-all-products-btn"
              >
                {t("home.featured.viewAll")}{" "}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 rtl:rotate-180 transition-transform"
                />
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showFeaturedBadge
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-primary py-16 lg:py-20" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-display font-black text-4xl lg:text-5xl text-white uppercase leading-tight">
                {t("home.cta.title1")}
                <br />
                {t("home.cta.title2")}
              </h2>
              <p className="text-primary-foreground/80 mt-3 text-base max-w-xl">
                {t("home.cta.description")}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link href="/contact">
                <button
                  className="bg-white text-primary hover:bg-gray-100 px-8 py-4 font-display font-black uppercase tracking-wider text-base transition-colors"
                  data-testid="cta-contact-btn"
                >
                  {t("home.cta.contact")}
                </button>
              </Link>
              <Link href="/products">
                <button
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 font-display font-black uppercase tracking-wider text-base transition-colors"
                  data-testid="cta-products-btn"
                >
                  {t("home.cta.browse")}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS TEASER */}
      <section
        className="bg-white py-20 lg:py-28"
        data-testid="projects-teaser-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionIntro
            tag={t("home.clients.tag")}
            title={
              <>
                {t("home.clients.title1")}
                <br />
                {t("home.clients.title2")}
              </>
            }
            description={t("home.clients.description")}
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
            {clientNames.map((name) => (
              <div
                key={name}
                className="border border-gray-200 p-4 flex items-center justify-center text-center hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group"
                data-testid={`contractor-badge`}
              >
                <span className="font-display font-bold text-sm text-gray-600 group-hover:text-gray-900 uppercase">
                  {name}
                </span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/projects">
              <button
                className="flex items-center gap-3 mx-auto bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 font-display font-bold uppercase tracking-wider text-sm transition-colors "
                data-testid="view-projects-btn"
              >
                {t("home.clients.viewAll")}
                <ArrowRight size={16} className="rtl:rotate-180" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
