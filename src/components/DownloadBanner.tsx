import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function DownloadBanner() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-brand-dark py-20 lg:py-28">
      {/* Background Texture/Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="text-center lg:text-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
                <div className="h-px w-12 bg-primary" />
                <span className="text-primary font-heading font-semibold uppercase tracking-[0.3em] text-sm">
                  {t("downloads.hero.tag")}
                </span>
              </div>
              
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-white mb-6 leading-tight">
                {t("downloads.banner.title")}
              </h2>
              
              <p className="font-body text-gray-400 text-lg mb-10 max-w-xl mx-auto lg:mx-0">
                {t("downloads.banner.subtitle")}
              </p>
              
              <Link href="/downloads">
                <button className="group flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 font-heading font-bold uppercase tracking-wider text-sm transition-all shadow-lg shadow-primary/20 mx-auto lg:mx-0">
                  {t("downloads.banner.cta")}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </button>
              </Link>
            </motion.div>
          </div>
          
          {/* Mockup Display */}
          <div className="relative h-[300px] sm:h-[400px] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[500px]"
            >
              {/* Stacked Brochures Mockup */}
              <div className="relative">
                {/* Back Item */}
                <div className="absolute top-0 right-0 w-2/3 aspect-[3/4] bg-gray-800 rounded-lg shadow-2xl transform rotate-12 translate-x-10 -translate-y-10 border border-white/10 overflow-hidden opacity-50">
                   <img src="/images/imgs-Downlods/EG-Block-Quality.jpg" alt="Mockup" className="w-full h-full object-cover grayscale" />
                </div>
                
                {/* Middle Item */}
                <div className="absolute top-0 right-1/2 w-2/3 aspect-[3/4] bg-gray-700 rounded-lg shadow-2xl transform -rotate-6 -translate-x-10 -translate-y-5 border border-white/10 overflow-hidden z-10 opacity-80">
                   <img src="/images/imgs-Downlods/EG-Block-Brochure.jpg" alt="Mockup" className="w-full h-full object-cover" />
                </div>
                
                {/* Front Item */}
                <div className="relative mx-auto w-2/3 aspect-[3/4] bg-white rounded-lg shadow-2xl transform border border-white/20 overflow-hidden z-20">
                   <img src="/images/imgs-Downlods/EG-Block-Company-Profile.jpg" alt="Mockup" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
