import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { Filter, ArrowRight, SlidersHorizontal } from "lucide-react";
import { products, categories, type ProductCategory } from "@/data/products";

const categoryLabel: Record<string, string> = {
  "all": "All Products",
  "hollow-blocks": "Hollow Blocks",
  "solid-bricks": "Solid Bricks",
  "interlock": "Interlock Pavers",
  "curbstones": "Curbstones",
};

const categoryVisual: Record<string, string> = {
  "hollow-blocks": "from-slate-800 to-slate-900",
  "solid-bricks": "from-stone-700 to-stone-900",
  "interlock": "from-zinc-700 to-zinc-900",
  "curbstones": "from-neutral-700 to-neutral-900",
};

const categorySymbol: Record<string, string> = {
  "hollow-blocks": "◻◻",
  "solid-bricks": "▪▪▪",
  "interlock": "⬡⬡",
  "curbstones": "▬▬",
};

export default function Products() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const urlCategory = params.get("category") as ProductCategory | null;
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>(urlCategory || "all");

  useEffect(() => {
    if (urlCategory) setActiveCategory(urlCategory);
  }, [urlCategory]);

  const filtered = activeCategory === "all" ? products : products.filter(p => p.category === activeCategory);

  return (
    <main className="pt-16 overflow-x-hidden">
      {/* HEADER */}
      <section className="bg-[#0d1420] py-20 lg:py-24 relative overflow-hidden" data-testid="products-header">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-orange-500" />
            <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Product Catalog</span>
          </div>
          <h1 className="font-display font-black text-5xl lg:text-7xl text-white uppercase leading-tight mb-4" data-testid="products-heading">
            Our Products
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Heavy density concrete products manufactured to Egyptian Standards (1292-2015). Every product certified, every delivery on time.
          </p>
        </div>
      </section>

      {/* CATEGORY OVERVIEW CARDS */}
      <section className="bg-[#111827] py-10" data-testid="category-overview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`p-5 text-left border transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-gray-700 hover:border-gray-500"
                }`}
                data-testid={`category-overview-${cat.id}`}
              >
                <div className={`text-2xl mb-2 transition-colors ${activeCategory === cat.id ? "text-orange-500" : "text-gray-600"}`}>
                  {categorySymbol[cat.id]}
                </div>
                <div className={`font-display font-bold text-sm uppercase tracking-wide ${activeCategory === cat.id ? "text-orange-500" : "text-gray-400"}`}>
                  {cat.label}
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {products.filter(p => p.category === cat.id).length} products
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="bg-gray-50 border-b border-gray-200 sticky top-16 z-30" data-testid="filter-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-2 text-gray-500 text-sm shrink-0 mr-2">
              <SlidersHorizontal size={15} />
              <span className="font-semibold uppercase text-xs tracking-wider">Filter:</span>
            </div>
            {(["all", ...categories.map(c => c.id)] as const).map((cat) => (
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
                {categoryLabel[cat]}
              </button>
            ))}
            <div className="ml-auto shrink-0 text-sm text-gray-400 font-semibold">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="bg-white py-12 lg:py-16 min-h-[600px]" data-testid="products-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              <Filter size={40} className="mx-auto mb-4 opacity-30" />
              <p className="font-display font-bold text-xl uppercase">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <div
                    className="bg-white border border-gray-200 group hover:border-orange-500/40 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
                    data-testid={`product-card-${product.id}`}
                  >
                    {/* Visual */}
                    <div className={`bg-gradient-to-br ${categoryVisual[product.category]} h-44 flex items-center justify-center relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-5">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className="absolute border border-orange-500/40" style={{ width: `${(i + 1) * 30}px`, height: `${(i + 1) * 30}px`, left: `${50 - (i + 1) * 15}%`, top: `${50 - (i + 1) * 15}%` }} />
                        ))}
                      </div>
                      <div className="relative text-center px-4">
                        <div className="font-display font-black text-3xl text-white/30 group-hover:text-orange-500/50 transition-colors duration-300">
                          {categorySymbol[product.category]}
                        </div>
                        <div className="font-display font-bold text-xs text-white/30 uppercase tracking-wider mt-2">
                          {product.category.replace(/-/g, ' ')}
                        </div>
                      </div>
                      {product.featured && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-orange-500 text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider">
                            Featured
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="mb-3">
                        <h3 className="font-display font-bold text-lg text-[#111827] uppercase leading-tight mb-1">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-400">{product.dimensions}</p>
                      </div>

                      {/* Specs grid */}
                      <div className="grid grid-cols-2 gap-1.5 mb-4">
                        {[
                          { label: "Weight", value: product.weight },
                          { label: "Density", value: product.density },
                          { label: "Compressive", value: product.compressiveStrength.split('/')[0].split('(')[0].trim() },
                          { label: "Water Abs.", value: product.waterAbsorption },
                          { label: "Fire Resist.", value: product.fireResistance },
                          ...(product.loadedSurfaceArea ? [{ label: "Surface Area", value: product.loadedSurfaceArea }] : []),
                        ].slice(0, 4).map(({ label, value }) => (
                          <div key={label} className="bg-gray-50 border border-gray-100 px-2.5 py-2">
                            <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider">{label}</div>
                            <div className="text-xs font-bold text-[#111827] mt-0.5 truncate">{value}</div>
                          </div>
                        ))}
                      </div>

                      {product.colors && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {product.colors.map(color => (
                            <span key={color} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 font-semibold uppercase tracking-wide">{color}</span>
                          ))}
                        </div>
                      )}

                      <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Eg. Standards 1292-2015</span>
                        <div className="flex items-center gap-1.5 text-orange-500 font-display font-bold uppercase text-xs tracking-wider group-hover:gap-2.5 transition-all duration-200">
                          Details <ArrowRight size={12} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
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
              <h3 className="font-display font-bold text-xl text-[#111827] uppercase mb-1">All Products Use Premium Raw Materials</h3>
              <p className="text-gray-500 text-sm">High grade Portland cement · Dolomite aggregates · Sand · Usable after 28 days from production date</p>
            </div>
            <Link href="/contact">
              <button className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 font-display font-bold uppercase tracking-wider text-sm transition-colors flex items-center gap-2" data-testid="request-quote-btn">
                Request Quote <ArrowRight size={15} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
