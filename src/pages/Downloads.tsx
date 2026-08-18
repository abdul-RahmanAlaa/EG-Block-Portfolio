import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { downloads } from "@/data/downloads";
import DownloadCard from "@/components/DownloadCard";

export default function Downloads() {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-brand-dark overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/products/hollow-block-1.webp" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark to-brand-dark" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6 justify-center">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-heading font-semibold uppercase tracking-[0.3em] text-sm">
                {t("downloads.hero.tag")}
              </span>
              <div className="h-px w-12 bg-primary" />
            </div>
            
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-6 uppercase">
              {t("downloads.hero.title")}
            </h1>
            
            <p className="font-body text-gray-400 text-lg max-w-2xl mx-auto">
              {t("downloads.hero.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {downloads.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <DownloadCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info Section (Optional) */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h3 className="font-heading font-bold text-2xl text-brand-dark mb-4">
             {t("contact.info.title")}
           </h3>
           <p className="font-body text-gray-600 mb-8">
             {t("contact.header.subtitle")}
           </p>
           <div className="flex flex-wrap justify-center gap-4">
             <a 
               href="tel:01000000000" 
               className="bg-brand-dark text-white px-6 py-3 font-heading font-bold rounded hover:bg-gray-800 transition-colors"
             >
               {t("contact.info.phones")}
             </a>
             <a 
               href="/contact" 
               className="border-2 border-brand-dark text-brand-dark px-6 py-3 font-heading font-bold rounded hover:bg-brand-dark hover:text-white transition-all"
             >
               {t("nav.contact")}
             </a>
           </div>
        </div>
      </section>
    </main>
  );
}
