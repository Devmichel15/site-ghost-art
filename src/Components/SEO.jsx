import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, keywords, image, url }) {
  const siteTitle = "Ghost Arts | Arte Urbana em Angola";
  const defaultDescription =
    "Ghost Arts - Especialistas em Arte Urbana, Graffiti e Murais em Angola. Transformamos espaços com arte personalizada e profissional.";
  const defaultImage = "/logo.jpeg"; // Ensure this image exists in public folder
  const siteUrl = "https://ghostarts.ao"; // Replace with actual domain

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title ? `${title} | ${siteTitle}` : siteTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta
        name="keywords"
        content={
          keywords ||
          "arte urbana, graffiti, angola, murais, decoração, ghost arts"
        }
      />
      <link rel="canonical" href={url ? `${siteUrl}${url}` : siteUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url ? `${siteUrl}${url}` : siteUrl} />
      <meta property="og:title" content={title || siteTitle} />
      <meta
        property="og:description"
        content={description || defaultDescription}
      />
      <meta property="og:image" content={image || defaultImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url ? `${siteUrl}${url}` : siteUrl} />
      <meta name="twitter:title" content={title || siteTitle} />
      <meta
        name="twitter:description"
        content={description || defaultDescription}
      />
      <meta name="twitter:image" content={image || defaultImage} />
    </Helmet>
  );
}
