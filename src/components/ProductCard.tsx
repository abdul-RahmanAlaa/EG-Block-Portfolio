import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Product } from "@/data/products";
import { categoryVisual, categorySymbol } from "@/data/products";
import { productImages } from "@/data/images";

interface ProductCardProps {
  product: Product;
  showFeaturedBadge?: boolean;
}

export default function ProductCard({
  product,
  showFeaturedBadge = false,
}: ProductCardProps) {
  const { t } = useTranslation();
  const imgSrc = productImages[product.id];
  const productName = t(`productData.${product.id}.name`, {
    defaultValue: product.name,
  });
  const dimensions = t(`productData.${product.id}.dimensions`, {
    defaultValue: product.dimensions,
  });
  const colors = product.colors
    ? (t(`productData.${product.id}.colors`, {
        defaultValue: product.colors,
        returnObjects: true,
      }) as string[])
    : undefined;

  const specs = [
    {
      label: t("products.card.weight"),
      value: t(`productData.${product.id}.weight`, {
        defaultValue: product.weight,
      }),
    },
    {
      label: t("products.card.density"),
      value: t(`productData.${product.id}.density`, {
        defaultValue: product.density,
      }),
    },
    {
      label: t("products.card.compressive"),
      value: t(`productData.${product.id}.quickCompressive`, {
        defaultValue: product.compressiveStrength.split("/")[0].split("(")[0].trim(),
      }),
    },
    {
      label: t("products.card.waterAbs"),
      value: t(`productData.${product.id}.waterAbsorption`, {
        defaultValue: product.waterAbsorption,
      }),
    },
  ];

  return (
    <Link href={`/products/${product.id}`}>
      <div
        className="bg-white border border-gray-200 group hover:border-primary/40 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden h-full flex flex-col"
        data-testid={`product-card-${product.id}`}
      >
        {/* Visual / Image */}
        <div
          className={`bg-linear-to-br ${categoryVisual[product.category]} h-44 flex items-center justify-center relative overflow-hidden shrink-0`}
        >
          {imgSrc && (
            <img
              src={imgSrc}
              alt={productName}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute inset-0 opacity-5">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute border border-primary/40"
                style={{
                  width: `${(i + 1) * 30}px`,
                  height: `${(i + 1) * 30}px`,
                  left: `${50 - (i + 1) * 15}%`,
                  top: `${50 - (i + 1) * 15}%`,
                }}
              />
            ))}
          </div>
          <div className="relative text-center px-4 z-10">
            <div className="font-display font-black text-3xl text-white/50 group-hover:text-primary/70 transition-colors duration-300">
              {categorySymbol[product.category]}
            </div>
          </div>

          {showFeaturedBadge && product.featured && (
            <div className="absolute top-3 inset-e-3 z-10">
              <span className="bg-primary text-white text-[10px] font-bold uppercase px-2 py-1 flex items-center gap-1">
                <Star size={10} fill="white" /> {t("products.card.featured")}
              </span>
            </div>
          )}
          {!showFeaturedBadge && product.featured && (
            <div className="absolute top-3 inset-s-3 z-10">
              <span className="bg-primary text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider">
                {t("products.card.featured")}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1 block">
              {t(`categories.${product.category}.label`)}
            </span>
            <h3 className="font-display font-bold text-lg text-gray-900 uppercase leading-tight">
              {productName}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">{dimensions}</p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 mb-4">
            {specs.map(({ label, value }) => (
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

          {colors && (
            <div className="flex flex-wrap gap-1 mb-3">
              {colors.map((color) => (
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
              {t("products.card.standard")}
            </span>
            <div className="flex items-center gap-1.5 text-primary font-display font-bold uppercase text-xs tracking-wider group-hover:gap-2.5 transition-all duration-200">
              {t("products.card.details")}{" "}
              <ArrowRight size={12} className="rtl:rotate-180" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
