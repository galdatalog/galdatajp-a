import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  faqItems?: Array<{ question: string; answer: string }>;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  image, 
  url, 
  type = 'article',
  publishedTime,
  modifiedTime,
  faqItems
}) => {
  const siteTitle = "GAL DATA LABS";
  const fullTitle = `${title} | ${siteTitle}`;
  const defaultImage = "https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=2000";
  const currentImage = image || defaultImage;
  const currentUrl = url || (typeof window !== 'undefined' ? window.location.href : "https://galdatalabs.com");
  const isoDate = new Date().toISOString();

  // JSON-LD Generators
  const schemas = [];

  // 1. Article Schema
  if (type === 'article') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": title,
      "image": [currentImage],
      "datePublished": publishedTime || isoDate,
      "dateModified": modifiedTime || publishedTime || isoDate,
      "author": [{
          "@type": "Organization",
          "name": "Gal Data Labs",
          "url": "https://galdatalabs.com"
      }],
      "publisher": {
          "@type": "Organization",
          "name": "Gal Data Labs",
          "logo": {
            "@type": "ImageObject",
            "url": "https://galdatalabs.com/logo.png" 
          }
      },
      "description": description,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": currentUrl
      }
    });

    // 2. Breadcrumb Schema (Automatic for Articles)
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [{
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://galdatalabs.com"
      }, {
        "@type": "ListItem",
        "position": 2,
        "name": "Journal",
        "item": "https://galdatalabs.com/blog"
      }, {
        "@type": "ListItem",
        "position": 3,
        "name": title,
        "item": currentUrl
      }]
    });
  }

  // 3. FAQ Schema
  if (faqItems && faqItems.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqItems.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    });
  }

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      {/* Open Graph / Facebook / Discord */}
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={currentImage} />
      <meta property="og:url" content={currentUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={currentImage} />

      {/* Structured Data Scripts */}
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;