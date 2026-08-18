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
    pdfUrl: "https://drive.google.com/file/d/1Fc4i5hnKPyLzeBP7BJUy86MCqGwsYUx5/view?usp=sharing",
    category: "catalog",
  },
  {
    id: "product-brochure",
    titleKey: "downloads.items.productBrochure.title",
    descriptionKey: "downloads.items.productBrochure.description",
    thumbnail: "/images/imgs-Downlods/EG-Block-Brochure.jpg",
    pdfUrl: "https://drive.google.com/file/d/10aiVkpzU_YA7PW6l9gOikchgq7D4mL0K/view?usp=sharing",
    category: "catalog",
  },
  {
    id: "quality-tests",
    titleKey: "downloads.items.qualityTests.title",
    descriptionKey: "downloads.items.qualityTests.description",
    thumbnail: "/images/imgs-Downlods/EG-Block-Quality.jpg",
    pdfUrl: "https://drive.google.com/file/d/11I3KredmKhE2686JkXJUW_SjMhijCjcL/view?usp=sharing",
    category: "technical",
  },
];
