import { useEffect } from "react";

export default function SEO({ title, description, keywords, image, url }) {
  const siteTitle = "Ghost Arts | Arte Urbana em Angola";
  const defaultDescription =
    "Ghost Arts - Especialistas em Arte Urbana, Graffiti e Murais em Angola. Transformamos espaços com arte personalizada e profissional.";
  // const defaultImage = "/logo.jpeg"; // Assuming usage in simple meta tags if we were to implement them dynamically, but for now just title.

  useEffect(() => {
    // Update Title
    document.title = title ? `${title} | ${siteTitle}` : siteTitle;

    // Optional: Update other meta tags dynamically if really needed,
    // but for a static site/SPA without SSR, these don't get indexed by some crawlers anyway.
    // The static tags in index.html cover the base case.
  }, [title]);

  return null;
}
