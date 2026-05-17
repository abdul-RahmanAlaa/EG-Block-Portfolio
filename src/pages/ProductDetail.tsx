import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Package, Wrench, FileText, CheckCircle2, Palette } from "lucide-react";
import { useTranslation } from "react-i18next";
import { products, categoryVisual, categorySymbol } from "@/data/products";
import { productImages } from "@/data/images";

export default function ProductDetail() {
  const { t } = useTranslation();
  const params = useParams<{ id: string }>();
  const product = products.find((p) => p.id === params.id);
  const related = product ? products.filter((p) => p.category === product.category && p.id !== product.id) : [];

  if (!product) {
    return (
      <main className="pt-16 min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="font-display font-black text-6xl text-gray-200 mb-4">404</div>
          <h1 className="font-display font-bold text-2xl text-gray-900 uppercase mb-4">{t("productDetail.notFound")}</h1>
          <Link href="/products">
            <button className="flex items-center gap-2 mx-auto bg-primary text-white px-6 py-3 font-display font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors  ">
              <ArrowLeft size={16} className="rtl:rotate-180" /> {t("productDetail.backToProducts")}
            </button>
          </Link>
        </div>
      </main>
    );
  }

  const imgSrc = productImages[product.id];
  const productName = t(`productData.${product.id}.name`, {
    defaultValue: product.name,
  });
  const productText = (field: string, fallback: string) =>
    t(`productData.${product.id}.${field}`, { defaultValue: fallback });
  const productList = (field: string, fallback: string[]) =>
    t(`productData.${product.id}.${field}`, {
      defaultValue: fallback,
      returnObjects: true,
    }) as string[];

  const specs = [
    { label: t("productDetail.specs.dimensions"),         value: productText("dimensions", product.dimensions) },
    { label: t("productDetail.specs.weight"),             value: productText("weight", product.weight) },
    { label: t("productDetail.specs.density"),            value: productText("density", product.density) },
    { label: t("productDetail.specs.compressiveStrength"), value: productText("compressiveStrength", product.compressiveStrength) },
    { label: t("productDetail.specs.fireResistance"),     value: productText("fireResistance", product.fireResistance) },
    { label: t("productDetail.specs.waterAbsorption"),    value: productText("waterAbsorption", product.waterAbsorption) },
    ...(product.loadedSurfaceArea ? [{ label: t("productDetail.specs.loadedSurfaceArea"), value: productText("loadedSurfaceArea", product.loadedSurfaceArea) }] : []),
    ...(product.thickness ? [{ label: t("productDetail.specs.thickness"), value: productText("thickness", product.thickness) }] : []),
    ...(product.blocksPerM2 ? [{ label: t("productDetail.specs.blocksPerM2"), value: productText("blocksPerM2", product.blocksPerM2) }] : []),
    ...(product.weightPerM2 ? [{ label: t("productDetail.specs.weightPerM2"), value: productText("weightPerM2", product.weightPerM2) }] : []),
  ];

  const quickSpecs = [
    { label: t("productDetail.quickSpec.weight"),      value: productText("weight", product.weight) },
    { label: t("productDetail.quickSpec.density"),     value: productText("density", product.density) },
    { label: t("productDetail.quickSpec.compressive"), value: productText("quickCompressive", product.compressiveStrength.split("/")[0].split("(")[0].trim()) },
    { label: t("productDetail.quickSpec.fireResist"),  value: productText("fireResistance", product.fireResistance) },
    { label: t("productDetail.quickSpec.waterAbs"),    value: productText("waterAbsorption", product.waterAbsorption) },
    ...(product.loadedSurfaceArea ? [{ label: t("productDetail.quickSpec.surfaceArea"), value: productText("loadedSurfaceArea", product.loadedSurfaceArea) }] : []),
  ];
  const colors = product.colors ? productList("colors", product.colors) : undefined;
  const materials = productList("materials", product.materials);
  const packaging = productList("packaging", product.packaging);
  const standards = productList("standards", product.standards);
  const applications = productList("applications", product.applications);

  return (
    <main className="pt-16 overflow-x-hidden bg-gray-50">
      {/* BREADCRUMB */}
      <div className="bg-gray-900 border-b border-gray-800" data-testid="breadcrumb">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs  ">
          <Link href="/products">
            <span className="text-gray-400 hover:text-primary transition-colors cursor-pointer font-bold uppercase tracking-wider">{t("nav.products")}</span>
          </Link>
          <span className="text-gray-700">/</span>
          <Link href={`/products?category=${product.category}`}>
            <span className="text-gray-400 hover:text-primary transition-colors cursor-pointer font-bold uppercase tracking-wider">
              {t(`categories.${product.category}.label`)}
            </span>
          </Link>
          <span className="text-gray-700">/</span>
          <span className="text-primary font-bold uppercase tracking-wider">{productName}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* HERO ROW */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
          {/* Visual */}
          <div
            className={`bg-gradient-to-br ${categoryVisual[product.category]} aspect-square max-h-[480px] flex items-center justify-center relative overflow-hidden`}
            data-testid="product-visual"
          >
            {imgSrc && (
              <img src={imgSrc} alt={productName} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-50" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute inset-0 opacity-5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="absolute border border-primary" style={{ width: `${(i + 1) * 60}px`, height: `${(i + 1) * 60}px`, left: `${50 - (i + 1) * 7}%`, top: `${50 - (i + 1) * 7}%` }} />
              ))}
            </div>
            <div className="relative text-center z-10">
              <div className="font-display font-black text-8xl text-white/20">{categorySymbol[product.category]}</div>
              <div className="font-display font-bold text-sm text-white/30 uppercase tracking-[0.3em] mt-4">{productName}</div>
            </div>
            {product.featured && (
              <div className="absolute top-4 start-4 z-10">
                <span className="bg-primary text-white text-xs font-bold uppercase px-3 py-1.5 tracking-wider">{t("productDetail.featuredProduct")}</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <Link href="/products">
              <button className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider mb-6 group  " data-testid="back-to-products">
                <ArrowLeft size={15} className="group-hover:-translate-x-1 rtl:rotate-180 transition-transform" /> {t("productDetail.back")}
              </button>
            </Link>
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 mb-3">
              {t(`categories.${product.category}.label`)}
            </span>
            <h1 className="font-display font-black text-4xl lg:text-5xl text-gray-900 uppercase leading-tight mb-4" data-testid="product-name">
              {productName}
            </h1>
            <p className="text-gray-500 leading-relaxed mb-8">{productText("description", product.description)}</p>

            <div className="grid grid-cols-2 gap-2 mb-8">
              {quickSpecs.slice(0, 6).map(({ label, value }) => (
                <div key={label} className="bg-gray-100 border border-gray-200 px-4 py-3" data-testid={`quick-spec`}>
                  <div className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">{label}</div>
                  <div className="font-bold text-gray-900 text-sm mt-0.5">{value}</div>
                </div>
              ))}
            </div>

            {colors && (
              <div className="mb-6">
                <div className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2 flex items-center gap-2  ">
                  <Palette size={13} /> {t("productDetail.colors")}
                </div>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <span key={color} className="bg-white border border-gray-200 text-gray-600 text-sm font-semibold uppercase px-3 py-1 tracking-wide">{color}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3  ">
              <Link href="/contact">
                <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-7 py-3.5 font-display font-bold uppercase tracking-wider text-sm transition-colors group  " data-testid="product-inquiry-btn">
                  {t("productDetail.requestQuote")} <ArrowRight size={15} className="group-hover:translate-x-1 rtl:rotate-180 transition-transform" />
                </button>
              </Link>
              <Link href="/products">
                <button className="flex items-center gap-2 border border-gray-300 hover:border-primary/40 text-gray-600 hover:text-primary px-7 py-3.5 font-display font-bold uppercase tracking-wider text-sm transition-all" data-testid="browse-more-btn">
                  {t("productDetail.browseMore")}
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* DETAIL SECTIONS */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 bg-white border border-gray-200 overflow-hidden" data-testid="full-specs-table">
            <div className="bg-gray-900 px-6 py-4 flex items-center gap-3  ">
              <FileText size={18} className="text-primary" />
              <h2 className="font-display font-bold text-white uppercase tracking-wider">{t("productDetail.specs.title")}</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {specs.map(({ label, value }) => (
                <div key={label} className="flex px-6 py-3.5 odd:bg-gray-50/50  " data-testid="spec-row">
                  <div className="text-xs font-semibold text-gray-500 w-1/2 uppercase tracking-wide">{label}</div>
                  <div className="text-sm font-bold text-gray-900 w-1/2">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 overflow-hidden" data-testid="materials-section">
              <div className="bg-gray-900 px-5 py-3 flex items-center gap-3  ">
                <Wrench size={16} className="text-primary" />
                <h2 className="font-display font-bold text-white text-sm uppercase tracking-wider">{t("productDetail.materials")}</h2>
              </div>
              <div className="p-5 space-y-2">
                {materials.map((m) => (
                  <div key={m} className="flex items-center gap-3  ">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                    <span className="text-sm text-gray-600">{m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 overflow-hidden" data-testid="packaging-section">
              <div className="bg-gray-900 px-5 py-3 flex items-center gap-3  ">
                <Package size={16} className="text-primary" />
                <h2 className="font-display font-bold text-white text-sm uppercase tracking-wider">{t("productDetail.packaging")}</h2>
              </div>
              <div className="p-5 space-y-2">
                {packaging.map((p) => (
                  <div key={p} className="flex items-center gap-3  ">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                    <span className="text-sm text-gray-600">{p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary p-5" data-testid="standards-section">
              <div className="flex items-center gap-2 mb-3  ">
                <CheckCircle2 size={18} className="text-white" />
                <h2 className="font-display font-bold text-white text-sm uppercase tracking-wider">{t("productDetail.standards")}</h2>
              </div>
              {standards.map((s) => (
                <div key={s} className="text-primary-foreground/90 text-sm font-semibold">{s}</div>
              ))}
              <p className="text-primary-foreground/70 text-xs mt-2">{t("productDetail.usageNote")}</p>
            </div>
          </div>
        </div>

        {/* APPLICATIONS */}
        <div className="bg-white border border-gray-200 overflow-hidden mb-12" data-testid="applications-section">
          <div className="bg-gray-900 px-6 py-4 flex items-center gap-3  ">
            <CheckCircle2 size={18} className="text-primary" />
            <h2 className="font-display font-bold text-white uppercase tracking-wider">{t("productDetail.applications")}</h2>
          </div>
          <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {applications.map((app) => (
              <div key={app} className="bg-gray-50 border border-gray-100 px-4 py-3 flex items-center gap-3  " data-testid="application-item">
                <div className="w-2 h-2 bg-primary shrink-0" />
                <span className="text-sm text-gray-700 font-medium">{app}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RELATED */}
        {related.length > 0 && (
          <div data-testid="related-products">
            <div className="flex items-center gap-3 mb-6    ">
              <div className="h-px w-8 bg-primary" />
              <h2 className="font-display font-bold text-xl text-gray-900 uppercase tracking-wider">
                {t("productDetail.relatedTitle")} {t(`categories.${product.category}.label`)}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.slice(0, 3).map((p) => {
                const relatedName = t(`productData.${p.id}.name`, {
                  defaultValue: p.name,
                });
                const relatedDimensions = t(`productData.${p.id}.dimensions`, {
                  defaultValue: p.dimensions,
                });

                return (
                  <Link key={p.id} href={`/products/${p.id}`}>
                    <div className="bg-white border border-gray-200 p-5 flex items-center gap-4 group hover:border-primary/40 hover:shadow-md transition-all duration-300 cursor-pointer  " data-testid={`related-product-${p.id}`}>
                      <div className={`w-12 h-12 bg-gradient-to-br ${categoryVisual[p.category]} flex items-center justify-center shrink-0 overflow-hidden`}>
                        {productImages[p.id] ? (
                          <img src={productImages[p.id]} alt={relatedName} loading="lazy" className="w-full h-full object-cover opacity-60" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
                        ) : (
                          <span className="text-white/40 text-lg">{categorySymbol[p.category][0]}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-display font-bold text-sm text-gray-900 uppercase truncate">{relatedName}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{relatedDimensions}</div>
                      </div>
                      <ArrowRight size={15} className="text-gray-300 group-hover:text-primary group-hover:translate-x-1 rtl:rotate-180 transition-all duration-200 shrink-0" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
