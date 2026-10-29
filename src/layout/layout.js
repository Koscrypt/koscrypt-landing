import Head from "next/head";
import React, { useEffect } from "react";
import Modal from "react-modal";
import Preloader from "../components/Preloader";
import Footer from "./footer";
import MagicCursor from "./magic-cursor";
import site from "../content/site";
import structuredData from "../content/structured-data";

export default function Layout({ children }) {
  useEffect(() => {
    Modal.setAppElement("#__next");
  }, []);

  return (
    <div>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{site.title}</title>
        <meta name="description" content={site.description} />
        <meta name="author" content={site.legalName} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={`${site.url}/`} />
        <link rel="icon" href="/logo.ico" />
        <link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />
        <meta name="theme-color" content="#e4e9f0" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Resumen para modelos de lenguaje" />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_CO" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:url" content={`${site.url}/`} />
        <meta property="og:title" content={site.title} />
        <meta property="og:description" content={site.description} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Koscrypt: ciberseguridad orientada a IA y guiada por IA" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={site.title} />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content={`${site.url}${site.ogImage}`} />

        <meta name="geo.region" content="CO-DC" />
        <meta name="geo.placename" content="Bogotá" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
        />
      </Head>
      <Preloader />
      <div className="cavani_tm_all_wrap">
        {children}
        <Footer />
        <MagicCursor />
      </div>
      <div className="cavani_fn_moving_box"></div>
    </div>
  );
}
