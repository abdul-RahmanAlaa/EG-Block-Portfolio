import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Link } from "wouter";
import { Filter, ArrowRight, SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { products, categories, categorySymbol, type ProductCategory } from "@/data/products";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";

export default function Products() {
  const { t } = useTranslation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const urlCategory = params.get("category") as ProductCategory | null;
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>(urlCategory ?? "all");

  useEffect(() => {
    if (urlCategory) setActiveCategory(urlCategory);
  }, [urlCategory]);

  const filtered = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-16 overflow-x-hidden">
      <PageHeader
        tag={t("products.header.tag")}
        title={t("products.header.title")}
        subtitle={t("products.header.subtitle")}
        testId="products-header"
        headingTestId="products-heading"
      />

      {/* CATEGORY OVERVIEW */}
      <section className="bg-gray-900 py-10" data-testid="category-overview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`p-5 text-start border transition-all duration-300 ${
                  activeCategory === cat.id ? "border-orange-500 bg-orange-500/10" : "border-gray-700 hover:border-gray-500"
                }`}
                data-testid={`category-overview-${cat.id}`}
              >
                <div className={`text-2xl mb-2 transition-colors ${activeCategory === cat.id ? "text-orange-500" : "text-gray-600"}`}>
                  {categorySymbol[cat.id]}
                </div>
                <div className={`font-display font-bold text-sm uppercase tracking-wide ${activeCategory === cat.id ? "text-orange-500" : "text-gray-400"}`}>
                  {t(`categories.${cat.id}.label`)}
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {t("products.categoryOverview.count", { count: products.filter((p) => p.category === cat.id).length })}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="bg-gray-50 border-b border-gray-200 sticky top-16 z-30" data-testid="filter-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-3 overflow-x-auto">
            <div className="flex items-center gap-2 text-gray-500 shrink-0 me-2">
              <SlidersHorizontal size={15} />
              <span className="font-semibold uppercase text-xs tracking-wider">{t("products.filter.label")}</span>
            </div>
            {(["all", ...categories.map((c) => c.id)] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as "all" | ProductCategory)}
                className={`px-4 py-2 font-display font-bold uppercase tracking-wider text-xs whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-orange-500 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-orange-500/40 hover:text-orange-500"
                }`}
                data-testid={`filter-btn-${cat}`}
              >
                {cat === "all" ? t("products.filter.all") : t(`categories.${cat}.label`)}
              </button>
            ))}
            <div className="ms-auto shrink-0 text-sm text-gray-400 font-semibold">
              {t("products.filter.count", { count: filtered.length })}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="bg-white py-12 lg:py-16 min-h-96" data-testid="products-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              <Filter size={40} className="mx-auto mb-4 opacity-30" />
              <p className="font-display font-bold text-xl uppercase">{t("products.filter.all")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* MATERIALS NOTE */}
      <section className="bg-gray-50 py-12 border-t border-gray-200" data-testid="materials-note">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl text-gray-900 uppercase mb-1">{t("products.materials.title")}</h3>
              <p className="text-gray-500 text-sm">{t("products.materials.text")}</p>
            </div>
            <Link href="/contact">
              <button className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 font-display font-bold uppercase tracking-wider text-sm transition-colors flex items-center gap-2 rtl:flex-row-reverse" data-testid="request-quote-btn">
                {t("products.materials.cta")} <ArrowRight size={15} className="rtl:rotate-180" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
