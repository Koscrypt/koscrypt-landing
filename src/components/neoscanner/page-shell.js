import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import site from "../../content/site";
import styles from "../../../styles/neoscanner.module.css";

export default function PageShell({ title, description, path, lang = "es-CO", children }) {
  const url = `${site.url}${path}`;

  return (
    <div className={styles.page} lang={lang}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content={site.legalName} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        <link rel="icon" href="/logo.ico" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
      </Head>

      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Koscrypt, ir al inicio">
          <Image src="/img/logo/koscrypt-logo-light.svg" alt="Koscrypt" width={142} height={32} priority />
        </Link>
        <nav className={styles.nav} aria-label="neoScanner">
          <Link href="/neoscanner/">neoScanner</Link>
          <Link href="/neoscanner/privacy/">Privacidad</Link>
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>
          &copy; {new Date().getFullYear()} {site.legalName} ·{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </footer>
    </div>
  );
}
