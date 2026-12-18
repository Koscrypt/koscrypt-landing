import Image from "next/image";
import Link from "next/link";
import React from "react";
import PageShell from "../../src/components/neoscanner/page-shell";
import styles from "../../styles/neoscanner.module.css";

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.koscrypt.scanner";

export default function NeoScanner() {
  return (
    <PageShell
      title="neoScanner: escáner de documentos a PDF sin anuncios | Koscrypt"
      description="Escanea documentos a PDF sin anuncios, sin marca de agua y sin suscripción. Tus documentos se quedan en tu teléfono. Un solo pago para Pro."
      path="/neoscanner/"
    >
      <section className={styles.hero}>
        <div>
          <h1>neoScanner</h1>
          <p className={styles.lead}>
            Convierte el papel en PDF nítidos en segundos, sin anuncios, sin marca de agua y sin suscripción. Todo se queda en tu teléfono.
          </p>
          <a className={styles.playButton} href={PLAY_URL} target="_blank" rel="noopener noreferrer">
            Descárgala en Google Play
          </a>
        </div>
        <div className={styles.screens}>
          <Image src="/img/neoscanner/biblioteca.png" alt="Biblioteca de neoScanner con documentos nombrados automáticamente" width={1080} height={2400} sizes="(min-width: 760px) 220px, 45vw" priority />
          <Image src="/img/neoscanner/visor.png" alt="Visor de neoScanner mostrando una factura escaneada" width={1080} height={2400} sizes="(min-width: 760px) 220px, 45vw" priority />
        </div>
      </section>

      <h2>Escanea, organiza y comparte</h2>
      <ul>
        <li>Detección de bordes, recorte y corrección de perspectiva automáticos.</li>
        <li>Documentos de varias páginas en un solo escaneo, o fotos importadas desde tu galería.</li>
        <li>Cambia el nombre de los documentos, reordena y elimina páginas.</li>
        <li>Exporta en PDF o en imágenes JPEG y compártelos con la app que elijas, sin marca de agua.</li>
      </ul>

      <h2>Privada por diseño</h2>
      <ul>
        <li>Sin cuenta, sin inicio de sesión y sin anuncios.</li>
        <li>Tus documentos nunca salen de tu teléfono, salvo que los exportes o compartas.</li>
        <li>No necesita permisos de cámara ni de almacenamiento.</li>
      </ul>
      <p>
        Lee la <Link href="/neoscanner/privacy/">política de privacidad</Link>.
      </p>

      <h2>Gratis y Pro</h2>
      <p>
        La versión gratuita guarda un documento a la vez: expórtalo o compártelo y escanea el siguiente. Pro es un solo pago a través de Google Play, sin suscripción, y añade:
      </p>
      <ul>
        <li>Documentos ilimitados.</li>
        <li>Reconocimiento de texto: PDF exportados con texto seleccionable y buscable.</li>
        <li>Búsqueda dentro de todos tus documentos.</li>
        <li>Documentos con nombre automático a partir de su texto.</li>
      </ul>

      <h2>Soporte</h2>
      <p>
        ¿Dudas o problemas? Escríbenos a <a href="mailto:admin@koscrypt.com">admin@koscrypt.com</a>.
      </p>
    </PageShell>
  );
}
