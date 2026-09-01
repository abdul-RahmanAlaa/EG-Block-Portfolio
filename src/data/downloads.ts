export interface DownloadItem {
  id: string;
  titleKey: string;
  descriptionKey: string;
  thumbnail: string;
  pdfUrl: string;
  category: "catalog" | "certificate" | "technical" | "guide";
}

export const downloads: DownloadItem[] = [
  {
    id: "company-profile",
    titleKey: "downloads.items.companyProfile.title",
    descriptionKey: "downloads.items.companyProfile.description",
    thumbnail: "/images/imgs-Downlods/EG-Block-Company-Profile.jpg",
    pdfUrl: "https://drive.google.com/file/d/1Y3HkjBaaA8BdCc51bi_slZL59HD5OMG7/view?usp=sharing",
    category: "catalog",
  },
  {
    id: "product-brochure",
    titleKey: "downloads.items.productBrochure.title",
    descriptionKey: "downloads.items.productBrochure.description",
    thumbnail: "/images/imgs-Downlods/EG-Block-Brochure.jpg",
    pdfUrl: "https://drive.google.com/file/d/1DRFlhHf3KUpQp9nT3qiWFw1r7ruFpBSm/view?usp=sharing",
    category: "catalog",
  },
  {
    id: "quality-tests",
    titleKey: "downloads.items.qualityTests.title",
    descriptionKey: "downloads.items.qualityTests.description",
    thumbnail: "/images/imgs-Downlods/EG-Block-Quality.jpg",
    pdfUrl: "https://drive.google.com/file/d/1KVrSB2UYV9eBZ75YRGTHHYU5QZxJQC5z/view?usp=sharing",
    category: "technical",
  },
];
