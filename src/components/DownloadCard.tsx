import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { DownloadItem } from "@/data/downloads";
import { motion } from "framer-motion";

interface DownloadCardProps {
  item: DownloadItem;
}

export default function DownloadCard({ item }: DownloadCardProps) {
  const { t } = useTranslation();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full overflow-hidden border border-gray-100 bg-white shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow group">
        <CardHeader className="p-0">
          <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
            <img
              src={item.thumbnail}
              alt={t(item.titleKey)}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <Download className="text-white w-12 h-12" />
            </div>
          </div>
          <div className="p-6">
            <CardTitle className="font-heading font-bold text-xl text-brand-dark mb-2 line-clamp-1">
              {t(item.titleKey)}
            </CardTitle>
            <CardDescription className="font-body text-gray-600 text-sm line-clamp-2">
              {t(item.descriptionKey)}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <a
            href={item.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary/90 text-white font-heading font-bold py-3 px-4 rounded transition-all active:scale-[0.98] shadow-md hover:shadow-primary/20"
          >
            <Download size={18} />
            {t("downloads.btnDownload")}
          </a>
        </CardContent>
      </Card>
    </motion.div>
  );
}
