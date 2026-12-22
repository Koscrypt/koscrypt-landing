import React from "react";
import PageShell from "../../src/components/neoscanner/page-shell";
import styles from "../../styles/neoscanner.module.css";

const CONTACT = "admin@koscrypt.com";
const MLKIT_DISCLOSURE = "https://developers.google.com/ml-kit/android-data-disclosure";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";

export default function NeoScannerPrivacy() {
  return (
    <PageShell
      title="neoScanner: política de privacidad · privacy policy"
      description="Política de privacidad de neoScanner, el escáner de documentos y lector de PDF de Koscrypt. Tus documentos se quedan en tu dispositivo."
      path="/neoscanner/privacy/"
    >
      <nav className={styles.languages} aria-label="Idioma · Language">
        <a href="#es">Español</a>
        <a href="#en">English</a>
      </nav>

      <section id="es" lang="es" className={styles.section}>
        <h1>Política de privacidad de neoScanner</h1>
        <p className={styles.meta}>Vigente desde el 22 de diciembre de 2026 · Publicada por Koscrypt</p>

        <p>neoScanner es un escáner de documentos y lector de PDF para Android. No tiene cuentas, ni anuncios, ni servidores propios. Esta política explica qué pasa con tu información cuando la usas.</p>

        <h2>Tus documentos se quedan en tu dispositivo</h2>
        <ul>
          <li>Las páginas escaneadas, los PDF que abres, el texto de ambos, tus correcciones, los títulos y los datos de búsqueda se guardan solo en el almacenamiento privado de la app, en tu dispositivo.</li>
          <li>Cuando abres un PDF, la app guarda su propia copia. El archivo original nunca cambia, y borrar la copia en la app no borra el original.</li>
          <li>Nunca se nos envían a nosotros ni a nadie más. Tampoco se incluyen en las copias de seguridad de Android en la nube ni en las transferencias entre dispositivos.</li>
          <li>Un documento solo sale de tu dispositivo cuando tú decides exportarlo o compartirlo, y va a la app o al lugar que elijas.</li>
          <li>El texto que copias va al portapapeles de Android, que pueden leer tu teclado y la app en la que lo pegues.</li>
          <li>Al desinstalar la app se borran todos tus documentos. Exporta antes lo que quieras conservar.</li>
        </ul>

        <h2>Escaneo y reconocimiento de texto</h2>
        <p>El escaneo usa ML Kit Document Scanner de Google, y el reconocimiento de texto (Pro) usa ML Kit Text Recognition de Google, para los escaneos y para las páginas de PDF que no tienen texto propio. Los dos procesan tus imágenes en el dispositivo. El texto que un PDF ya tiene lo lee la propia app, también en el dispositivo. Tus imágenes, tus PDF y su texto no se suben a ningún sitio.</p>
        <p>Para diagnosticar problemas y medir el uso, ML Kit envía a Google cierta información técnica. Incluye el modelo del dispositivo y la versión de Android, el nombre del paquete y la versión de la app, un identificador por instalación, métricas de rendimiento y códigos de error. Google la cifra en tránsito y no la comparte con terceros. Esta información no incluye tus documentos ni datos personales. Puedes ver el detalle en la <a href={MLKIT_DISCLOSURE}>información sobre datos de ML Kit</a>.</p>

        <h2>Compras</h2>
        <p>neoScanner Pro es una compra única a través de Google Play. Google Play procesa el pago según la <a href={GOOGLE_PRIVACY}>política de privacidad de Google</a>. Nunca vemos tus datos de pago. La app solo pregunta a Google Play si tu cuenta tiene Pro y guarda esa respuesta en el dispositivo.</p>

        <h2>Lo que no hacemos</h2>
        <ul>
          <li>Sin cuentas ni inicio de sesión.</li>
          <li>Sin anuncios ni identificadores publicitarios.</li>
          <li>Sin analítica ni seguimiento propios.</li>
          <li>No vendemos ni compartimos datos personales.</li>
        </ul>

        <h2>Permisos</h2>
        <p>La app no pide permisos de cámara, almacenamiento ni ubicación. La cámara la gestiona el escáner de Google Play services. La app solo lee los PDF que eliges o que le envías desde otra app. Los archivos exportados solo van adonde elijas con el selector de archivos o el menú de compartir de Android.</p>

        <h2>Menores</h2>
        <p>neoScanner no está dirigida a menores y no recoge a sabiendas información de nadie.</p>

        <h2>Cambios y contacto</h2>
        <p>Si esta política cambia, la nueva versión se publicará en esta dirección con una nueva fecha de vigencia. Para cualquier consulta, escribe a <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>

      <section id="en" lang="en" className={styles.section}>
        <h1>neoScanner privacy policy</h1>
        <p className={styles.meta}>Effective December 22, 2026 · Published by Koscrypt</p>

        <p>neoScanner is a document scanner and PDF reader for Android. It has no accounts, no ads and no servers of its own. This policy explains what happens to your information when you use it.</p>

        <h2>Your documents stay on your device</h2>
        <ul>
          <li>Scanned pages, the PDFs you open, the text of both, your corrections, titles and search data are stored only in the app&apos;s private storage on your device.</li>
          <li>When you open a PDF, the app keeps its own copy. The original file is never changed, and deleting the copy in the app does not delete the original.</li>
          <li>They are never sent to us or to anyone else. They are also excluded from Android cloud backups and device-to-device transfers.</li>
          <li>A document leaves your device only when you choose to export or share it. It then goes to the app or place you pick.</li>
          <li>Text you copy goes to the Android clipboard, which your keyboard and the app you paste it into can read.</li>
          <li>Uninstalling the app deletes all your documents. Export anything you want to keep first.</li>
        </ul>

        <h2>Scanning and text recognition</h2>
        <p>Scanning uses Google&apos;s ML Kit Document Scanner, and text recognition (Pro) uses Google&apos;s ML Kit Text Recognition, for scans and for PDF pages that have no text of their own. Both process your images on the device. The text a PDF already has is read by the app itself, also on the device. Your images, your PDFs and their text are not uploaded.</p>
        <p>To diagnose problems and measure usage, ML Kit sends Google some technical information. This includes the device model and Android version, the app&apos;s package name and version, a per-installation identifier, performance metrics and error codes. Google encrypts this information in transit and does not share it with third parties. The information does not include your documents or personal data. See <a href={MLKIT_DISCLOSURE}>Google&apos;s ML Kit data disclosure</a> for details.</p>

        <h2>Purchases</h2>
        <p>neoScanner Pro is a one-time purchase made through Google Play. Google Play processes the payment under <a href={GOOGLE_PRIVACY}>Google&apos;s privacy policy</a>. We never see your payment details. The app only asks Google Play whether your account owns Pro and keeps that answer on the device.</p>

        <h2>What we do not do</h2>
        <ul>
          <li>No accounts and no sign-in.</li>
          <li>No ads and no advertising identifiers.</li>
          <li>No analytics or tracking of our own.</li>
          <li>No sale or sharing of personal data.</li>
        </ul>

        <h2>Permissions</h2>
        <p>The app does not request camera, storage or location permissions. The camera is handled by Google Play services&apos; scanner. The app only reads the PDFs you pick or send to it from another app. Exported files go only where you choose through the Android file picker or share sheet.</p>

        <h2>Children</h2>
        <p>neoScanner is not directed to children and does not knowingly collect information from anyone.</p>

        <h2>Changes and contact</h2>
        <p>If this policy changes, the new version will be published at this address with a new effective date. For questions, write to <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>
    </PageShell>
  );
}
