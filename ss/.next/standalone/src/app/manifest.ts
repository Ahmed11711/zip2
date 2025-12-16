import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";
  return {
    name: "Astra E-Learning",
    short_name: "Astra",
    description: "Advanced e-learning platform for teachers and students",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#5D1555",
    icons: [
      {
        src: "/icon1.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon2.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon3.png",
        sizes: "1024x1024",
        type: "image/png",
      },
    ],
    screenshots: [
      {
        src: "/ChatGPT.png",
        sizes: "1200x630",
        type: "image/png",
        form_factor: "wide",
      },
    ],
    scope: "/",
    id: "/",
    categories: ["education", "productivity"],
    prefer_related_applications: false,
    related_applications: [],
    lang: "en",
    dir: "ltr",
  };
}



