import { Link } from "wouter";
import { ArrowRight, ChevronRight, Shield, Truck, Award, Factory, Star } from "lucide-react";
import { categories, featuredProducts } from "@/data/products";

function HeroBg() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#0d1420]" />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Accent glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl" />
      {/* Diagonal stripe */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-orange-500"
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
    </div>
  );
}

const categoryIcons: Record<string, string> = {
  "hollow-blocks": "◻",
  "solid-bricks": "▪",
  "interlock": "⬡",
  "curbstones": "▬",
};

const categoryVisual: Record<string, { bg: string; accent: string }> = {
  "hollow-blocks": { bg: "from-slate-800 to-slate-900", accent: "border-slate-600" },
  "solid-bricks": { bg: "from-stone-700 to-stone-900", accent: "border-stone-600" },
  "interlock": { bg: "from-zinc-700 to-zinc-900", accent: "border-zinc-600" },
  "curbstones": { bg: "from-neutral-700 to-neutral-900", accent: "border-neutral-600" },
};

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "3", label: "Companies Merged" },
  { value: "30+", label: "Major Contractors" },
  { value: "100%", label: "Egyptian Standards" },
];

const whyUs = [
  { icon: Shield, title: "Certified Quality", desc: "All products conform to Egyptian Standards (1292-2015)" },
  { icon: Factory, title: "Turkish Machinery", desc: "Finest Turkish equipment for consistent precision manufacturing" },
  { icon: Truck, title: "Nationwide Delivery", desc: "Large transportation fleet covering all Egyptian governorates" },
  { icon: Award, title: "Trusted by Leaders", desc: "Preferred supplier for Egypt's top real-estate developers" },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-16" data-testid="hero-section">
        <HeroBg />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-[0.3em] text-sm">
                Since 2014
              </span>
            </div>
            <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl text-white leading-none uppercase tracking-tight mb-6" data-testid="hero-heading">
              THE BEST<br />
              <span className="text-orange-500">QUALITY</span><br />
              YOU CAN HAVE
            </h1>
            <p className="text-gray-400 text-lg lg:text-xl max-w-2xl mb-10 leading-relaxed" data-testid="hero-description">
              Egypt's premier manufacturer of heavy density concrete products — hollow blocks, solid bricks, interlock pavers, and curbstones. Built to last, delivered on time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4" data-testid="hero-cta">
              <Link href="/products">
                <button className="flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 font-display font-bold uppercase tracking-wider text-base transition-all duration-200 group" data-testid="hero-btn-products">
                  View Products
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="flex items-center justify-center gap-3 border-2 border-gray-600 hover:border-orange-500 text-white px-8 py-4 font-display font-bold uppercase tracking-wider text-base transition-all duration-200 group" data-testid="hero-btn-contact">
                  Contact Us
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-orange-500/50" />
          <span className="text-xs uppercase tracking-widest rotate-0">Scroll</span>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-orange-500" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-orange-400">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center py-2 lg:py-0" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="font-display font-black text-4xl lg:text-5xl text-white">{stat.value}</div>
                <div className="text-orange-100 text-sm font-semibold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-white py-20 lg:py-28" data-testid="intro-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Who We Are</span>
              </div>
              <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight mb-6">
                Built on a<br />Foundation of <span className="text-orange-500">Excellence</span>
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-4">
                EG Block is the result of the merger of three established construction materials companies with over 10 years of combined market experience in Egypt. We specialize in manufacturing and marketing a complete range of heavy density concrete products.
              </p>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Equipped with the finest Turkish production machinery and an extensive transportation fleet, we deliver conformant, certified products to every governorate across Egypt — on schedule, every time.
              </p>
              <Link href="/about">
                <button className="flex items-center gap-3 text-orange-500 font-display font-bold uppercase tracking-wider text-sm hover:gap-5 transition-all duration-200 group" data-testid="intro-learn-more">
                  Learn Our Story
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
            {/* Why us blocks */}
            <div className="grid grid-cols-2 gap-4">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-gray-50 border border-gray-100 p-6 group hover:border-orange-500/30 hover:bg-orange-50/30 transition-all duration-300" data-testid={`why-us-${title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="w-10 h-10 bg-orange-500/10 flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors duration-300">
                    <Icon size={20} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-display font-bold text-[#111827] text-lg uppercase mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-[#111827] py-20 lg:py-28" data-testid="categories-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Product Range</span>
              <div className="h-px w-8 bg-orange-500" />
            </div>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-white uppercase leading-tight">
              What We Manufacture
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const visual = categoryVisual[cat.id];
              return (
                <Link key={cat.id} href={`/products?category=${cat.id}`}>
                  <div
                    className={`relative overflow-hidden bg-gradient-to-b ${visual.bg} border ${visual.accent} border-opacity-40 p-8 cursor-pointer group hover:-translate-y-1 transition-all duration-300 hover:border-orange-500/50 min-h-[240px] flex flex-col justify-between`}
                    data-testid={`category-card-${cat.id}`}
                  >
                    <div>
                      <div className="text-4xl mb-4 text-orange-500/60 group-hover:text-orange-500 transition-colors">
                        {categoryIcons[cat.id]}
                      </div>
                      <h3 className="font-display font-black text-2xl text-white uppercase mb-3">{cat.label}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{cat.description}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-orange-500 font-display font-bold uppercase text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View Products <ArrowRight size={12} />
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-gray-50 py-20 lg:py-28" data-testid="featured-products-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Featured</span>
              </div>
              <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight">
                Top Products
              </h2>
            </div>
            <Link href="/products">
              <button className="flex items-center gap-2 text-sm font-display font-bold uppercase tracking-wider text-gray-500 hover:text-orange-500 transition-colors group" data-testid="view-all-products-btn">
                View All Products <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div
                  className="bg-white border border-gray-200 group hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden"
                  data-testid={`featured-product-${product.id}`}
                >
                  {/* Product visual */}
                  <div className="bg-gradient-to-br from-[#111827] to-slate-800 h-40 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-5">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="absolute border border-orange-500" style={{ width: `${(i + 1) * 20}px`, height: `${(i + 1) * 20}px`, left: `${50 - (i + 1) * 10}%`, top: `${50 - (i + 1) * 10}%` }} />
                      ))}
                    </div>
                    <div className="relative z-10 text-center">
                      <div className="font-display font-black text-2xl text-white/40 group-hover:text-orange-500/60 transition-colors">
                        {product.category === 'hollow-blocks' ? '◻◻' : product.category === 'solid-bricks' ? '▪▪▪' : product.category === 'interlock' ? '⬡⬡' : '▬▬'}
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="bg-orange-500 text-white text-xs font-bold uppercase px-2 py-1 flex items-center gap-1">
                        <Star size={10} fill="white" /> Featured
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-2 block">
                      {product.category.replace(/-/g, ' ')}
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#111827] uppercase mb-3">{product.name}</h3>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {[
                        { label: "Weight", value: product.weight },
                        { label: "Density", value: product.density },
                        { label: "Compressive", value: product.compressiveStrength.split(' ')[0] },
                        { label: "Fire Resist.", value: product.fireResistance },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-gray-50 px-2 py-1.5 border border-gray-100">
                          <div className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">{label}</div>
                          <div className="text-xs font-bold text-[#111827] truncate">{value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-orange-500 font-display font-bold uppercase text-xs tracking-wider group-hover:gap-3 transition-all duration-200">
                      View Details <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-orange-500 py-16 lg:py-20" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-display font-black text-4xl lg:text-5xl text-white uppercase leading-tight">
                Ready to Build<br />with the Best?
              </h2>
              <p className="text-orange-100 mt-3 text-base max-w-xl">
                Contact our team today for product specifications, pricing, and project consultation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link href="/contact">
                <button className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 font-display font-black uppercase tracking-wider text-base transition-colors" data-testid="cta-contact-btn">
                  Contact Us
                </button>
              </Link>
              <Link href="/products">
                <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 font-display font-black uppercase tracking-wider text-base transition-colors" data-testid="cta-products-btn">
                  Browse Products
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS TEASER */}
      <section className="bg-white py-20 lg:py-28" data-testid="projects-teaser-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">Our Track Record</span>
              <div className="h-px w-8 bg-orange-500" />
            </div>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight mb-4">
              Trusted by Egypt's<br />Top Developers
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              From Palm Hills to Mövenpick, EG Block has supplied construction materials to Egypt's most prestigious residential, commercial, and hospitality projects.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
            {["Hassan Allam Sons", "Arab Contractors", "Solid Constructions", "Concrete Plus", "Redcon", "Dorra", "Mabany Real Estate", "UECC", "Rowad", "Global"].map((name) => (
              <div key={name} className="border border-gray-200 p-4 flex items-center justify-center text-center hover:border-orange-500/30 hover:bg-orange-50/30 transition-all duration-300 group" data-testid={`contractor-badge-${name.toLowerCase().replace(/\s+/g, '-')}`}>
                <span className="font-display font-bold text-sm text-gray-600 group-hover:text-[#111827] uppercase">{name}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/projects">
              <button className="flex items-center gap-3 mx-auto bg-[#111827] hover:bg-[#1e2a3a] text-white px-8 py-4 font-display font-bold uppercase tracking-wider text-sm transition-colors" data-testid="view-projects-btn">
                View All Projects <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
