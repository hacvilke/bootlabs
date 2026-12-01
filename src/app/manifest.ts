import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JamLearn — Jamaican Secondary Education",
    short_name: "JamLearn",
    description:
      "Free lessons, quizzes, flashcards and exam preparation for Jamaican secondary school students.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf8",
    theme_color: "#1d7a46",
    orientation: "portrait-primary",
    categories: ["education"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
