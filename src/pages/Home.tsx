import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { categories, featuredProducts, categorySymbol } from "@/data/products";
import { categoryImages } from "@/data/images";
import { contractorLogos } from "@/data/contractor-images";
import { categoryGradient, featuredClientNames, homeStatKeys, homeWhyUs } from "@/data/home";
import SectionIntro from "@/components/SectionIntro";
import StatsBar from "@/components/StatsBar";
import ProductCard from "@/components/ProductCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LogosAnimation } from "@/components/LogosAnimation";

import DownloadBanner from "@/components/DownloadBanner";

export default function Home() {
  const { t } = useTranslation();

  const heroStats = homeStatKeys.map((key) => ({
    value: t(`home.stats.${key}.value`),
    label: t(`home.stats.${key}.label`),
  }));

  const downloadItems = [
    {
      key: "profile",
      image: "/images/imgs-Downlods/EG-Block-Company-Profile.jpg",
      alt: "Company Profile",
      title: t("home.download.profileTitle"),
      description: t("home.download.profileDesc"),
      href: "https://drive.google.com/file/d/1Fc4i5hnKPyLzeBP7BJUy86MCqGwsYUx5/view?usp=sharing",
      rel: undefined,
    },
    {
      key: "brochure",
      image: "/images/imgs-Downlods/EG-Block-Brochure.jpg",
      alt: "Brochure",
      title: t("home.download.brochureTitle"),
      description: t("home.download.brochureDesc"),
      href: "https://drive.google.com/file/d/10aiVkpzU_YA7PW6l9gOikchgq7D4mL0K/view?usp=sharing",
      rel: "noopener noreferrer",
    },
    {
      key: "quality",
      image: "/images/imgs-Downlods/EG-Block-Quality.jpg",
      alt: "Quality Tests",
      title: t("home.download.qualityTitle"),
      description: t("home.download.qualityDesc"),
      href: "https://drive.google.com/file/d/11I3KredmKhE2686JkXJUW_SjMhijCjcL/view?usp=sharing",
      rel: undefined,
    },
  ];

  return (
    <main className="overflow-x-hidden">
      {/* HERO */}

      <section className="relative min-h-screen flex items-center pt-8" data-testid="hero-section">
        <div className="absolute inset-0 bg-brand-dark" />
        {/* <img src="/images/products/car.webp" alt="car Photo" className="absolute opacity-50 right-0 top-1/2 -translate-y-1/3 w-1/2 max-w-2xl h-auto object-contain z-10" /> */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)",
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 lg:py-18">
          <div className="max-w-5xl">
            <div className="flex items-center gap-3 mb-6    ">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-heading font-semibold uppercase tracking-[0.3em] text-sm">{t("home.hero.tag")}</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-7xl text-white leading-\[1\.0\] tracking-[-0.02em] uppercase " data-testid="hero-heading">
              <span className="block -mt-3">{t("home.hero.line1")}</span>
              <span className="text-primary block mt-3">{t("home.hero.line2")}</span>
              <span className=" block">{t("home.hero.line3")}</span>
            </h1>
            <p className="text-gray-400 text-lg lg:text-xl max-w-2xl mb-10 leading-[1.8] font-body" data-testid="hero-description">
              {t("home.hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4" data-testid="hero-cta">
              <Link href="/products">
                <button
                  className="flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 font-body font-bold uppercase tracking-wider text-base leading-none transition-all duration-200 group"
                  data-testid="hero-btn-products">
                  {t("home.hero.btnProducts")} <ArrowRight size={18} className="group-hover:translate-x-1 rtl:rotate-180 transition-transform" />
                </button>
              </Link>
              <Link href="/contact">
                <button
                  className="flex items-center justify-center gap-3 border-2 border-gray-600 hover:border-primary text-white px-8 py-4 font-body font-bold uppercase tracking-wider text-base leading-none transition-all duration-200 group"
                  data-testid="hero-btn-contact">
                  {t("home.hero.btnContact")} <ChevronRight size={18} className="group-hover:translate-x-1 rtl:rotate-180 transition-transform" />
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <div className="w-px h-12 bg-linear-to-b from-transparent to-primary/50" />
          <span className="text-xs uppercase tracking-widest">{t("home.hero.scroll")}</span>
        </div>
      </section>

      {/* STATS */}
      <StatsBar stats={heroStats} testId="stats-section" />

      {/* Logos Animation */}
      <LogosAnimation />

      {/* INTRO */}
      <section className="bg-white py-20 lg:py-28" data-testid="intro-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionIntro
                tag={t("home.intro.tag")}
                title={
                  <>
                    {t("home.intro.title1")} <span className="text-primary">{t("home.intro.title2")}</span>
                  </>
                }
                centered={false}
                className="mb-6 "
              />
              <p className="text-gray-600 text-base leading-[1.8] mb-4 font-body">{t("home.intro.body1")}</p>
              <p className="text-gray-600 text-base leading-[1.8] mb-8 font-body">{t("home.intro.body2")}</p>
              <Link href="/about">
                <button className="flex items-center gap-3 text-primary font-body font-bold uppercase tracking-wider text-sm leading-none hover:gap-5 transition-all duration-200 group  " data-testid="intro-learn-more">
                  {t("home.intro.cta")} <ArrowRight size={16} className="group-hover:translate-x-1 rtl:rotate-180 transition-transform" />
                </button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {homeWhyUs.map(({ icon: Icon, key }) => (
                <div key={key} className="bg-gray-50 border border-gray-100 p-6 group hover:border-primary/30 hover:bg-primary/5 transition-all duration-300" data-testid={`why-us-card`}>
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <Icon size={20} className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading font-semibold text-gray-900 text-lg uppercase mb-2">{t(`home.whyUs.${key}.title`)}</h3>
                  <p className="text-gray-500 text-sm leading-[1.8] font-body">{t(`home.whyUs.${key}.desc`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-gray-900 py-20 lg:py-28" data-testid="categories-section">
        <div className="max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8">
          <SectionIntro tag={t("home.categories.tag")} title={t("home.categories.title")} dark />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link className="block h-full" key={cat.id} href={`/products?category=${cat.id}`}>
                <div
                  className={`h-full flex flex-col relative overflow-hidden bg-linear-to-b ${categoryGradient[cat.id]} p-8 cursor-pointer group hover:-translate-y-1 transition-all duration-300 hover:border-primary/50 border border-white/10 min-h-\[340px\] flex flex-col justify-between`}
                  data-testid={`category-card-${cat.id}`}>
                  {categoryImages[cat.id] && (
                    <img
                      src={categoryImages[cat.id]}
                      alt={t(`categories.${cat.id}.label`)}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  )}
                  <div className="relative z-10">
                    <div className="text-4xl mb-4 text-primary/60 group-hover:text-primary transition-colors">{categorySymbol[cat.id]}</div>
                    <h3 className="font-heading font-black text-2xl text-white uppercase mb-3">{t(`categories.${cat.id}.label`)}</h3>
                    <p className="text-gray-400 text-sm leading-[1.8] font-body">{t(`categories.${cat.id}.description`)}</p>
                  </div>
                  <div className="relative z-10 mt-6 flex items-center gap-2 text-primary font-body font-semibold uppercase text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300  ">
                    {t("home.categories.viewProducts")} <ArrowRight size={12} className="rtl:rotate-180" />
                  </div>
                  <div className="absolute bottom-0 inset-s-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-gray-50 py-20 lg:py-28" data-testid="featured-products-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <SectionIntro tag={t("home.featured.tag")} title={t("home.featured.title")} centered={false} className="mb-0" />
            <Link href="/products">
              <button className="flex items-center gap-2 text-sm font-body font-semibold uppercase tracking-wider text-gray-500 hover:text-primary transition-colors group  " data-testid="view-all-products-btn">
                {t("home.featured.viewAll")} <ArrowRight size={14} className="group-hover:translate-x-1 rtl:rotate-180 transition-transform" />
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} showFeaturedBadge />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-primary py-16 lg:py-20" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-heading font-black text-4xl lg:text-5xl text-white uppercase leading-[1.25] tracking-[-0.02em]">
                {t("home.cta.title1")}
                <br />
                {t("home.cta.title2")}
              </h2>
              <p className="text-primary-foreground/80 mt-3 text-base max-w-xl">{t("home.cta.description")}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link href="/contact">
                <button className="bg-white text-primary hover:bg-gray-100 px-8 py-4 font-body font-bold uppercase tracking-wider text-base leading-none transition-colors" data-testid="cta-contact-btn">
                  {t("home.cta.contact")}
                </button>
              </Link>
              <Link href="/products">
                <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 font-body font-bold uppercase tracking-wider text-base leading-none transition-colors" data-testid="cta-products-btn">
                  {t("home.cta.browse")}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS TEASER */}
      <section className="bg-white py-12 lg:py-14" data-testid="projects-teaser-section">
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
          <div className=" grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
            {featuredClientNames.map((name) => (
              <div
                key={name}
                className={`border border-gray-200 w-full h-28 p-4 flex items-center justify-center text-center transition-all duration-300 group ${contractorLogos[name]?.bg === "white" ? "bg-white" : "bg-black"}`}
                data-testid={`contractor-badge`}>
                {contractorLogos[name] ? (
                  <img
                    src={contractorLogos[name].src}
                    alt={t(`projectData.contractors.${name}`, { defaultValue: name })}
                    className=" mx-2  max-w-full object-contain"
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                ) : (
                  <span className="font-body font-semibold text-sm text-gray-600 group-hover:text-gray-900 uppercase">
                    {t(`projectData.contractors.${name}`, {
                      defaultValue: name,
                    })}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/projects">
              <button
                id="download-section"
                className="flex items-center gap-3 mx-auto bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 font-body font-bold uppercase tracking-wider text-sm leading-none transition-colors "
                data-testid="view-projects-btn">
                {t("home.clients.viewAll")}
                <ArrowRight size={16} className="rtl:rotate-180" />
              </button>
            </Link>
          </div>
        </div>
        {/* Add Buttons To Download */}
        <section className=" py-6 lg:py-6" data-testid="download-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* <SectionIntro tag={t("home.download.tag")} title={t("home.download.mainTitle")} centered={true} className="mb-12" /> */}

            {/* Cards Grid */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {downloadItems.map((item) => (
                <Card key={item.key} className="overflow-hidden border border-gray-100 bg-white shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <CardHeader className="p-6 pb-0">
                    <div className="h-48 bg-gray-100 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                      <img src={item.image} alt={item.alt} className="object-fill h-full w-full" />
                    </div>
                    <CardTitle className="font-bold text-xl text-gray-800 mb-2">{item.title}</CardTitle>
                    <CardDescription className="text-gray-600 text-sm mb-4">{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <a
                      href={item.href}
                      target="_blank"
                      download={item.key !== "brochure" ? true : undefined}
                      rel={item.rel}
                      className="block w-full text-center bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded transition-colors">
                      {t("home.download.btnDownload")}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div> */}
          </div>
        </section>
      </section>
      <DownloadBanner />
    </main>
  );
}
