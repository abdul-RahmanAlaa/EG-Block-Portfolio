import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Package, Wrench, FileText, CheckCircle2, Palette } from "lucide-react";
import { products } from "@/data/products";

const categoryVisual: Record<string, string> = {
  "hollow-blocks": "from-slate-800 to-slate-900",
  "solid-bricks": "from-stone-700 to-stone-900",
  "interlock": "from-zinc-700 to-zinc-900",
  "curbstones": "from-neutral-700 to-neutral-900",
};

const categorySymbol: Record<string, string> = {
  "hollow-blocks": "◻◻◻",
  "solid-bricks": "▪▪▪",
  "interlock": "⬡⬡⬡",
  "curbstones": "▬▬▬",
};

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const product = products.find(p => p.id === params.id);
  const categoryProducts = product ? products.filter(p => p.category === product.category && p.id !== product.id) : [];

  if (!product) {
    return (
      <main className="pt-16 min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="font-display font-black text-6xl text-gray-200 mb-4">404</div>
          <h1 className="font-display font-bold text-2xl text-[#111827] uppercase mb-4">Product Not Found</h1>
          <Link href="/products">
            <button className="flex items-center gap-2 mx-auto bg-orange-500 text-white px-6 py-3 font-display font-bold uppercase tracking-wider text-sm hover:bg-orange-600 transition-colors">
              <ArrowLeft size={16} /> Back to Products
            </button>
          </Link>
        </div>
      </main>
    );
  }

  const specs = [
    { label: "Dimensions", value: product.dimensions },
    { label: "Average Weight", value: product.weight },
    { label: "Dry Product Density", value: product.density },
    { label: "Compressive Strength", value: product.compressiveStrength },
    { label: "Fire Resistance", value: product.fireResistance },
    { label: "Average Water Absorption", value: product.waterAbsorption },
    ...(product.loadedSurfaceArea ? [{ label: "Loaded Surface Area", value: product.loadedSurfaceArea }] : []),
    ...(product.thickness ? [{ label: "Thickness Options", value: product.thickness }] : []),
    ...(product.blocksPerM2 ? [{ label: "Blocks per m²", value: product.blocksPerM2 }] : []),
    ...(product.weightPerM2 ? [{ label: "Weight per m²", value: product.weightPerM2 }] : []),
  ];

  return (
    <main className="pt-16 overflow-x-hidden bg-gray-50">
      {/* BREADCRUMB */}
      <div className="bg-[#111827] border-b border-gray-800" data-testid="breadcrumb">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/products">
              <span className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer font-semibold uppercase text-xs tracking-wider">Products</span>
            </Link>
            <span className="text-gray-700">/</span>
            <Link href={`/products?category=${product.category}`}>
              <span className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer font-semibold uppercase text-xs tracking-wider">
                {product.category.replace(/-/g, ' ')}
              </span>
            </Link>
            <span className="text-gray-700">/</span>
            <span className="text-orange-500 font-bold uppercase text-xs tracking-wider">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
          {/* Visual */}
          <div className={`bg-gradient-to-br ${categoryVisual[product.category]} aspect-square max-h-[480px] flex items-center justify-center relative overflow-hidden rounded-sm`} data-testid="product-visual">
            <div className="absolute inset-0 opacity-5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="absolute border border-orange-500" style={{ width: `${(i + 1) * 60}px`, height: `${(i + 1) * 60}px`, left: `${50 - (i + 1) * 7}%`, top: `${50 - (i + 1) * 7}%` }} />
              ))}
            </div>
            <div className="relative text-center">
              <div className="font-display font-black text-8xl text-white/20">{categorySymbol[product.category]}</div>
              <div className="font-display font-bold text-sm text-white/30 uppercase tracking-[0.3em] mt-4">{product.name}</div>
            </div>
            {product.featured && (
              <div className="absolute top-4 left-4">
                <span className="bg-orange-500 text-white text-xs font-bold uppercase px-3 py-1.5 tracking-wider">Featured Product</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <Link href="/products">
              <button className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors text-sm font-bold uppercase tracking-wider mb-6 group" data-testid="back-to-products">
                <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" /> Back to Products
              </button>
            </Link>
            <span className="inline-block bg-orange-500/10 text-orange-500 text-xs font-bold uppercase tracking-wider px-3 py-1 mb-3">
              {product.category.replace(/-/g, ' ')}
            </span>
            <h1 className="font-display font-black text-4xl lg:text-5xl text-[#111827] uppercase leading-tight mb-4" data-testid="product-name">
              {product.name}
            </h1>
            <p className="text-gray-500 leading-relaxed mb-8">{product.description}</p>

            {/* Quick specs */}
            <div className="grid grid-cols-2 gap-2 mb-8">
              {specs.slice(0, 6).map(({ label, value }) => (
                <div key={label} className="bg-gray-100 border border-gray-200 px-4 py-3" data-testid={`quick-spec-${label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">{label}</div>
                  <div className="font-bold text-[#111827] text-sm mt-0.5">{value}</div>
                </div>
              ))}
            </div>

            {product.colors && (
              <div className="mb-6">
                <div className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2 flex items-center gap-2">
                  <Palette size={13} /> Available Colors
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <span key={color} className="bg-white border border-gray-200 text-gray-600 text-sm font-semibold uppercase px-3 py-1 tracking-wide">{color}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Link href="/contact">
                <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 font-display font-bold uppercase tracking-wider text-sm transition-colors group" data-testid="product-inquiry-btn">
                  Request Quote <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/products">
                <button className="flex items-center gap-2 border border-gray-300 hover:border-orange-500/40 text-gray-600 hover:text-orange-500 px-7 py-3.5 font-display font-bold uppercase tracking-wider text-sm transition-all" data-testid="browse-more-btn">
                  Browse More
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* DETAILED SECTIONS */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Full Specs Table */}
          <div className="lg:col-span-2 bg-white border border-gray-200 overflow-hidden" data-testid="full-specs-table">
            <div className="bg-[#111827] px-6 py-4 flex items-center gap-3">
              <FileText size={18} className="text-orange-500" />
              <h2 className="font-display font-bold text-white uppercase tracking-wider">Technical Specifications</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {specs.map(({ label, value }) => (
                <div key={label} className="flex px-6 py-3.5 odd:bg-gray-50/50" data-testid={`spec-${label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="text-sm font-semibold text-gray-500 w-1/2 uppercase text-xs tracking-wide">{label}</div>
                  <div className="text-sm font-bold text-[#111827] w-1/2">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Side info */}
          <div className="space-y-4">
            {/* Materials */}
            <div className="bg-white border border-gray-200 overflow-hidden" data-testid="materials-section">
              <div className="bg-[#111827] px-5 py-3 flex items-center gap-3">
                <Wrench size={16} className="text-orange-500" />
                <h2 className="font-display font-bold text-white text-sm uppercase tracking-wider">Raw Materials</h2>
              </div>
              <div className="p-5 space-y-2">
                {product.materials.map(m => (
                  <div key={m} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
                    <span className="text-sm text-gray-600">{m}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Packaging */}
            <div className="bg-white border border-gray-200 overflow-hidden" data-testid="packaging-section">
              <div className="bg-[#111827] px-5 py-3 flex items-center gap-3">
                <Package size={16} className="text-orange-500" />
                <h2 className="font-display font-bold text-white text-sm uppercase tracking-wider">Packaging</h2>
              </div>
              <div className="p-5 space-y-2">
                {product.packaging.map(p => (
                  <div key={p} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
                    <span className="text-sm text-gray-600">{p}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Standards */}
            <div className="bg-orange-500 p-5" data-testid="standards-section">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 size={18} className="text-white" />
                <h2 className="font-display font-bold text-white text-sm uppercase tracking-wider">Standards</h2>
              </div>
              {product.standards.map(s => (
                <div key={s} className="text-orange-100 text-sm font-semibold">{s}</div>
              ))}
              <p className="text-orange-200 text-xs mt-2">Product can be used 28 days from production date.</p>
            </div>
          </div>
        </div>

        {/* Applications */}
        <div className="bg-white border border-gray-200 overflow-hidden mb-12" data-testid="applications-section">
          <div className="bg-[#111827] px-6 py-4 flex items-center gap-3">
            <CheckCircle2 size={18} className="text-orange-500" />
            <h2 className="font-display font-bold text-white uppercase tracking-wider">Applications & Usage</h2>
          </div>
          <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {product.applications.map(app => (
              <div key={app} className="bg-gray-50 border border-gray-100 px-4 py-3 flex items-center gap-3" data-testid={`application-${app.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="w-2 h-2 bg-orange-500 shrink-0" />
                <span className="text-sm text-gray-700 font-medium">{app}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related */}
        {categoryProducts.length > 0 && (
          <div data-testid="related-products">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-orange-500" />
              <h2 className="font-display font-bold text-xl text-[#111827] uppercase tracking-wider">
                More {product.category.replace(/-/g, ' ')}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryProducts.slice(0, 3).map(p => (
                <Link key={p.id} href={`/products/${p.id}`}>
                  <div className="bg-white border border-gray-200 p-5 flex items-center gap-4 group hover:border-orange-500/40 hover:shadow-md transition-all duration-300 cursor-pointer" data-testid={`related-product-${p.id}`}>
                    <div className={`w-12 h-12 bg-gradient-to-br ${categoryVisual[p.category]} flex items-center justify-center shrink-0`}>
                      <span className="text-white/40 text-lg">{categorySymbol[p.category][0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display font-bold text-sm text-[#111827] uppercase truncate">{p.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{p.dimensions}</div>
                    </div>
                    <ArrowRight size={15} className="text-gray-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
