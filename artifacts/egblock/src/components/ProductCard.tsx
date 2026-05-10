import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { categoryVisual, categorySymbol } from "@/data/products";

interface ProductCardProps {
  product: Product;
  showFeaturedBadge?: boolean;
}

export default function ProductCard({
  product,
  showFeaturedBadge = false,
}: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div
        className="bg-white border border-gray-200 group hover:border-orange-500/40 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden h-full flex flex-col"
        data-testid={`product-card-${product.id}`}
      >
        {/* Visual */}
        <div
          className={`bg-gradient-to-br ${categoryVisual[product.category]} h-44 flex items-center justify-center relative overflow-hidden shrink-0`}
        >
          <div className="absolute inset-0 opacity-5">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute border border-orange-500/40"
                style={{
                  width: `${(i + 1) * 30}px`,
                  height: `${(i + 1) * 30}px`,
                  left: `${50 - (i + 1) * 15}%`,
                  top: `${50 - (i + 1) * 15}%`,
                }}
              />
            ))}
          </div>
          <div className="relative text-center px-4">
            <div className="font-display font-black text-3xl text-white/30 group-hover:text-orange-500/50 transition-colors duration-300">
              {categorySymbol[product.category]}
            </div>
            <div className="font-display font-bold text-xs text-white/30 uppercase tracking-wider mt-2">
              {product.category.replace(/-/g, " ")}
            </div>
          </div>
          {showFeaturedBadge && product.featured && (
            <div className="absolute top-3 right-3">
              <span className="bg-orange-500 text-white text-[10px] font-bold uppercase px-2 py-1 flex items-center gap-1">
                <Star size={10} fill="white" /> Featured
              </span>
            </div>
          )}
          {!showFeaturedBadge && product.featured && (
            <div className="absolute top-3 left-3">
              <span className="bg-orange-500 text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider">
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-1 block">
              {product.category.replace(/-/g, " ")}
            </span>
            <h3 className="font-display font-bold text-lg text-gray-900 uppercase leading-tight">
              {product.name}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">{product.dimensions}</p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 mb-4">
            {[
              { label: "Weight", value: product.weight },
              { label: "Density", value: product.density },
              {
                label: "Compressive",
                value: product.compressiveStrength
                  .split("/")[0]
                  .split("(")[0]
                  .trim(),
              },
              { label: "Water Abs.", value: product.waterAbsorption },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="bg-gray-50 border border-gray-100 px-2.5 py-2"
              >
                <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider">
                  {label}
                </div>
                <div className="text-xs font-bold text-gray-900 mt-0.5 truncate">
                  {value}
                </div>
              </div>
            ))}
          </div>

          {product.colors && (
            <div className="flex flex-wrap gap-1 mb-3">
              {product.colors.map((color) => (
                <span
                  key={color}
                  className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 font-semibold uppercase tracking-wide"
                >
                  {color}
                </span>
              ))}
            </div>
          )}

          <div className="border-t border-gray-100 pt-3 mt-auto flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">
              ES 1292-2015
            </span>
            <div className="flex items-center gap-1.5 text-orange-500 font-display font-bold uppercase text-xs tracking-wider group-hover:gap-2.5 transition-all duration-200">
              Details <ArrowRight size={12} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
