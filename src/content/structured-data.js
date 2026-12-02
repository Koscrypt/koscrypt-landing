import site from "./site";
import services from "./services";
import news from "./news";
import faq from "./faq";

const orgId = `${site.url}/#organizacion`;
const siteId = `${site.url}/#sitio`;
const pageId = `${site.url}/#pagina`;

// schema.org graph for the home page: organization, site, page, services, articles and FAQ.
export default function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: site.name,
        legalName: site.legalName,
        url: `${site.url}/`,
        logo: `${site.url}${site.logo}`,
        image: `${site.url}${site.ogImage}`,
        description: site.description,
        email: site.email,
        telephone: site.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        areaServed: { "@type": "Country", name: "Colombia" },
        sameAs: site.sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: site.phone,
          email: site.email,
          availableLanguage: ["es"],
        },
        knowsAbout: [
          "Ciberseguridad guiada por IA",
          "Ciberseguridad orientada a IA",
          "Seguridad de modelos de lenguaje",
          "Pentesting",
          "Hacking ético",
          "Análisis de vulnerabilidades",
          "Auditoría ISO/IEC 27001",
          "Continuidad de negocio ISO 22301",
          "Gestión de riesgos ISO 31000",
          "Desarrollo de software seguro",
          "Automatización de procesos con IA",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de ciberseguridad, automatización y desarrollo",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.text,
              provider: { "@id": orgId },
              areaServed: { "@type": "Country", name: "Colombia" },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: "es-CO",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: `${site.url}/`,
        name: site.title,
        description: site.description,
        inLanguage: "es-CO",
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
        primaryImageOfPage: `${site.url}${site.ogImage}`,
      },
      ...news.map((article) => ({
        "@type": "NewsArticle",
        "@id": `${site.url}/#${article.id}`,
        headline: article.title,
        datePublished: article.isoDate,
        dateModified: article.isoDate,
        articleSection: article.tag,
        inLanguage: "es-CO",
        image: `${site.url}/${article.img}`,
        articleBody: [article.text1, article.text2, article.text3].join("\n\n"),
        author: { "@id": orgId },
        publisher: { "@id": orgId },
        mainEntityOfPage: { "@id": pageId },
      })),
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#preguntas-frecuentes`,
        inLanguage: "es-CO",
        isPartOf: { "@id": pageId },
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
