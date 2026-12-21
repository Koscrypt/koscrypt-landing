import React from "react";
import PageShell from "../../src/components/neoscanner/page-shell";
import styles from "../../styles/neoscanner.module.css";

const CONTACT = "admin@koscrypt.com";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const NAV = {
  label: "neoCleaner",
  links: [{ href: "/neocleaner/privacy/", text: "neoCleaner · Privacidad" }],
};

export default function NeoCleanerPrivacy() {
  return (
    <PageShell
      title="neoCleaner: política de privacidad · privacy policy"
      description="Política de privacidad de neoCleaner, el limpiador de fotos y videos de Koscrypt. Tus fotos y videos se quedan en tu dispositivo."
      path="/neocleaner/privacy/"
      nav={NAV}
    >
      <nav className={styles.languages} aria-label="Idioma · Language">
        <a href="#es">Español</a>
        <a href="#en">English</a>
      </nav>

      <section id="es" lang="es" className={styles.section}>
        <h1>Política de privacidad de neoCleaner</h1>
        <p className={styles.meta}>Vigente desde el 20 de diciembre de 2026 · Publicada por Koscrypt</p>

        <p>neoCleaner te ayuda a liberar espacio en tu teléfono Android encontrando fotos y videos duplicados, parecidos o grandes. No tiene cuentas, ni anuncios, ni servidores propios. Esta política explica qué pasa con tu información cuando la usas.</p>

        <h2>Tus fotos y videos se quedan en tu dispositivo</h2>
        <ul>
          <li>La app lee tus fotos y videos a través de la biblioteca multimedia de Android para medirlos y encontrar duplicados, fotos parecidas, capturas de pantalla y videos grandes. Todo este análisis se hace en tu dispositivo.</li>
          <li>Tus fotos, tus videos y los resultados del análisis nunca se nos envían a nosotros ni a nadie más.</li>
          <li>Para no volver a analizarlo todo, la app guarda en su almacenamiento privado una lista de nombres de archivo, tamaños, fechas y huellas de las imágenes, y los elementos que decidiste conservar. Esta lista no se incluye en las copias de seguridad de Android en la nube ni en las transferencias entre dispositivos, y se borra al desinstalar la app.</li>
          <li>Las copias comprimidas de los videos se guardan en tu galería, junto al original o en la carpeta Movies.</li>
        </ul>

        <h2>Borrado</h2>
        <p>La app nunca borra nada por su cuenta. Cada borrado pasa por el diálogo de confirmación de Android y va a la papelera del sistema, donde los elementos se quedan 30 días y se pueden restaurar desde tu galería.</p>

        <h2>Compras</h2>
        <p>neoCleaner Pro es una compra única a través de Google Play. Google Play procesa el pago según la <a href={GOOGLE_PRIVACY}>política de privacidad de Google</a>. Nunca vemos tus datos de pago. La app solo pregunta a Google Play si tu cuenta tiene Pro y guarda esa respuesta en el dispositivo.</p>
        <p>La compra usa la biblioteca Play Billing de Google. Para diagnosticar problemas, esta biblioteca envía a Google información técnica sobre la app y el dispositivo. Google la envía cifrada y no ha publicado su contenido exacto. La app nunca le pasa tus fotos, videos ni archivos.</p>

        <h2>Ajustes y recordatorios</h2>
        <p>Tus ajustes, como el tema o si los recordatorios están activados, se guardan en el dispositivo y pueden incluirse en tu copia de seguridad de Android, que controlas tú con tu cuenta de Google. Los recordatorios de limpieza (Pro) son notificaciones locales creadas en el dispositivo; no se envía nada para prepararlos.</p>

        <h2>Lo que no hacemos</h2>
        <ul>
          <li>Sin cuentas ni inicio de sesión.</li>
          <li>Sin anuncios ni identificadores publicitarios.</li>
          <li>Sin analítica, informes de fallos ni seguimiento propios.</li>
          <li>No vendemos ni compartimos datos personales.</li>
        </ul>

        <h2>Permisos</h2>
        <ul>
          <li><strong>Fotos y videos:</strong> para encontrar lo que ocupa espacio. Puedes dar acceso solo a algunas fotos; entonces la app revisa solo esas.</li>
          <li><strong>Notificaciones:</strong> para mostrar el progreso de la compresión de videos y, si los activas, los recordatorios de limpieza.</li>
          <li><strong>Servicio en primer plano:</strong> para seguir comprimiendo videos con la app en segundo plano, con una notificación visible.</li>
        </ul>
        <p>La app no pide permisos de ubicación, contactos, cámara ni micrófono.</p>

        <h2>Menores</h2>
        <p>neoCleaner no está dirigida a menores y no recoge a sabiendas información de nadie.</p>

        <h2>Cambios y contacto</h2>
        <p>Si esta política cambia, la nueva versión se publicará en esta dirección con una nueva fecha de vigencia. Para cualquier consulta, escribe a <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>

      <section id="en" lang="en" className={styles.section}>
        <h1>neoCleaner privacy policy</h1>
        <p className={styles.meta}>Effective December 20, 2026 · Published by Koscrypt</p>

        <p>neoCleaner helps you free up space on your Android phone by finding duplicate, similar and large photos and videos. It has no accounts, no ads and no servers of its own. This policy explains what happens to your information when you use it.</p>

        <h2>Your photos and videos stay on your device</h2>
        <ul>
          <li>The app reads your photos and videos through Android&apos;s media library to measure them and to find duplicates, similar shots, screenshots and large videos. All of this analysis runs on your device.</li>
          <li>Your photos, videos and the results of the analysis are never sent to us or to anyone else.</li>
          <li>To avoid scanning everything again, the app keeps a list of file names, sizes, dates and image fingerprints, and the items you chose to keep, in its private storage. This list is excluded from Android cloud backups and device-to-device transfers, and uninstalling the app deletes it.</li>
          <li>Compressed copies of videos are saved in your gallery, next to the original or in the Movies folder.</li>
        </ul>

        <h2>Deleting</h2>
        <p>The app never deletes anything by itself. Every deletion goes through Android&apos;s own confirmation dialog and to the system trash, where items stay for 30 days and can be restored from your gallery.</p>

        <h2>Purchases</h2>
        <p>neoCleaner Pro is a one-time purchase made through Google Play. Google Play processes the payment under <a href={GOOGLE_PRIVACY}>Google&apos;s privacy policy</a>. We never see your payment details. The app only asks Google Play whether your account owns Pro and keeps that answer on the device.</p>
        <p>The purchase uses Google&apos;s Play Billing Library. To diagnose problems, this library sends Google technical information about the app and the device. Google sends it encrypted and has not published its exact contents. The app never passes your photos, videos or files to it.</p>

        <h2>Settings and reminders</h2>
        <p>Your settings, such as the theme and whether reminders are on, are stored on the device and may be included in your Android backup, which is controlled by you and your Google account. Cleanup reminders (Pro) are local notifications created on the device; nothing is sent to prepare them.</p>

        <h2>What we do not do</h2>
        <ul>
          <li>No accounts and no sign-in.</li>
          <li>No ads and no advertising identifiers.</li>
          <li>No analytics, crash reporting or tracking of our own.</li>
          <li>No sale or sharing of personal data.</li>
        </ul>

        <h2>Permissions</h2>
        <ul>
          <li><strong>Photos and videos:</strong> to find what takes up space. You can give access to only some photos; the app then checks only those.</li>
          <li><strong>Notifications:</strong> to show the progress of video compression and, if you turn them on, cleanup reminders.</li>
          <li><strong>Foreground service:</strong> to keep compressing videos while the app is in the background, with a visible notification.</li>
        </ul>
        <p>The app does not request location, contacts, camera or microphone permissions.</p>

        <h2>Children</h2>
        <p>neoCleaner is not directed to children and does not knowingly collect information from anyone.</p>

        <h2>Changes and contact</h2>
        <p>If this policy changes, the new version will be published at this address with a new effective date. For questions, write to <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>
    </PageShell>
  );
}
