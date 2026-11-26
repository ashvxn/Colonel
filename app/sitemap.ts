import type { MetadataRoute } from "next";
import { GALLERY_PHOTOS } from "@/lib/galleryPhotos";

const SITE_URL = "https://majorsandeepunnikrishnanfoundation.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
      images: GALLERY_PHOTOS.map((p) => `${SITE_URL}${p.src}`),
    },
  ];
}
