import React from "react";
import PageShell from "../../src/components/neoscanner/page-shell";
import styles from "../../styles/neoscanner.module.css";

const CONTACT = "admin@koscrypt.com";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const NAV = {
  label: "neoDownloader",
  links: [{ href: "/neodownloader/privacy/", text: "neoDownloader · Privacidad" }],
};

export default function NeoDownloaderPrivacy() {
  return (
    <PageShell
      title="neoDownloader: política de privacidad · privacy policy"
      description="Política de privacidad de neoDownloader, el descargador de videos de Koscrypt. Tus descargas se quedan en tu dispositivo."
      path="/neodownloader/privacy/"
      nav={NAV}
    >
      <nav className={styles.languages} aria-label="Idioma · Language">
        <a href="#es">Español</a>
        <a href="#en">English</a>
      </nav>

      <section id="es" lang="es" className={styles.section}>
        <h1>Política de privacidad de neoDownloader</h1>
        <p className={styles.meta}>Vigente desde el 24 de diciembre de 2026 · Publicada por Koscrypt</p>

        <p>neoDownloader es un descargador de videos para Android. No tiene cuentas, ni anuncios, ni servidores propios. Esta política explica qué pasa con tu información cuando la usas.</p>

        <h2>Tus descargas se quedan en tu dispositivo</h2>
        <ul>
          <li>Los videos descargados se guardan en la carpeta Movies/neoDownloader de tu dispositivo, y las descargas de solo audio en Music/neoDownloader. Ahí los ven tu galería, tu reproductor de música y las demás apps con acceso a tus archivos multimedia.</li>
          <li>Los videos que mueves a la carpeta privada (Pro) se guardan en el almacenamiento privado de la app y no aparecen en la galería. No están cifrados.</li>
          <li>La app guarda en el dispositivo una lista de tus descargas: los títulos, los enlaces de origen, la página donde los encontraste, las carpetas que creaste, cuánto dura cada video o audio y dónde lo dejaste. También guarda tus ajustes.</li>
          <li>Nada de esto se nos envía a nosotros ni a nadie más.</li>
          <li>Si activaste la copia de seguridad de Android, Android puede incluir tus ajustes en tu propia copia de seguridad de Google. La lista de descargas, el punto donde dejaste cada video, la carpeta privada, los datos de navegación y el estado de Pro nunca se incluyen en las copias de seguridad ni en las transferencias entre dispositivos. No tenemos acceso a tu copia de seguridad.</li>
          <li>Al borrar una descarga, sale de la lista. Al desinstalar la app, o al borrar sus datos en los ajustes de Android, se borra todo lo que la app guarda: la lista de descargas, el punto donde dejaste cada video, los ajustes, los datos de navegación y la carpeta privada. Los archivos de Movies/neoDownloader y Music/neoDownloader se quedan en tu dispositivo. Saca antes de la carpeta privada lo que quieras conservar.</li>
        </ul>

        <h2>Videos que ya están en tu dispositivo</h2>
        <ul>
          <li>También puedes reproducir videos que no descargaste con la app: elige uno, añade una carpeta o ábrelo desde otra app. La app solo ve los videos y las carpetas que tú elijas. Al reproducirlos no los modifica.</li>
          <li>Con Pro también puedes guardar una copia de esos videos en tus carpetas o en la carpeta privada. La copia se hace en tu dispositivo, nosotros nunca la recibimos y la app la guarda como una descarga más.</li>
          <li>La app solo borra un original si se lo pides después de guardar su copia. En los videos de una carpeta que añadiste, Android también te lo pregunta antes; en Android 10 la app no los borra.</li>
          <li>De los últimos 500 de esos videos, la app guarda en tu dispositivo dónde están, cuánto duran, cuándo los reprodujiste y dónde los dejaste, para que puedas seguir más tarde.</li>
          <li>Puedes quitar una carpeta de la lista cuando quieras, y la app deja de tener acceso a ella.</li>
          <li>Si abres un video que está en una app de almacenamiento en la nube, esa app puede descargarlo. Se aplica su propia política de privacidad.</li>
        </ul>

        <h2>Navegación y descargas</h2>
        <p>La app solo se conecta a los sitios que abres en su navegador, a los enlaces que pegas o compartes con ella, y a DuckDuckGo cuando escribes una búsqueda en la barra de direcciones. Esos sitios reciben lo mismo que con cualquier navegador, como tu dirección IP y el tipo de dispositivo, y pueden guardar cookies, que se quedan en tu dispositivo. Cada sitio trata esa información según su propia política de privacidad.</p>
        <p>El navegador usa Google Safe Browsing, integrado en Android System WebView, para avisarte de los sitios peligrosos. Para ello, WebView puede enviar a Google fragmentos cortos y cifrados con hash de las direcciones que visitas, no las direcciones completas. La app desactiva las estadísticas de uso de WebView, así que WebView no envía informes de uso desde neoDownloader.</p>

        <h2>Compras</h2>
        <p>neoDownloader Pro es una compra única a través de Google Play. Google Play procesa el pago según la <a href={GOOGLE_PRIVACY}>política de privacidad de Google</a>. Nunca vemos tus datos de pago. La app solo pregunta a Google Play si tu cuenta tiene Pro y guarda esa respuesta en el dispositivo.</p>

        <h2>Lo que no hacemos</h2>
        <ul>
          <li>Sin cuentas ni inicio de sesión.</li>
          <li>Sin anuncios ni identificadores publicitarios.</li>
          <li>Sin analítica, informes de errores ni seguimiento propios.</li>
          <li>No recogemos tu historial de navegación ni tus descargas.</li>
          <li>No vendemos ni compartimos datos personales.</li>
        </ul>

        <h2>Permisos</h2>
        <ul>
          <li>Internet: para abrir los sitios que visitas y descargar los archivos que eliges.</li>
          <li>Notificaciones: para mostrar el progreso de una descarga y avisarte cuando termina. Puedes desactivarlas en los ajustes de Android. Con Pro, una notificación también muestra el título y los controles de lo que sigue sonando al salir de la app, incluso con la pantalla bloqueada. Los videos de la carpeta privada nunca aparecen ahí.</li>
          <li>Desbloqueo de la carpeta privada: la app pide a Android que confirme que eres tú con tu huella u otro dato biométrico, o con el bloqueo de pantalla (PIN, patrón o contraseña). Android hace la comprobación, y la app nunca recibe ni guarda esos datos.</li>
        </ul>
        <p>La app no pide permisos de cámara, micrófono, contactos, ubicación ni almacenamiento.</p>

        <h2>Menores</h2>
        <p>neoDownloader no está dirigida a menores y no recoge a sabiendas información de nadie.</p>

        <h2>Cambios y contacto</h2>
        <p>Si esta política cambia, la nueva versión se publicará en esta dirección con una nueva fecha de vigencia. Para cualquier consulta, escribe a <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>

      <section id="en" lang="en" className={styles.section}>
        <h1>neoDownloader privacy policy</h1>
        <p className={styles.meta}>Effective December 24, 2026 · Published by Koscrypt</p>

        <p>neoDownloader is a video downloader for Android. It has no accounts, no ads and no servers of its own. This policy explains what happens to your information when you use it.</p>

        <h2>Your downloads stay on your device</h2>
        <ul>
          <li>Downloaded videos are saved in the Movies/neoDownloader folder on your device, and audio-only downloads in Music/neoDownloader. Your gallery, your music player and other apps with access to your media can see them there.</li>
          <li>Videos you move to the private folder (Pro) are kept in the app&apos;s private storage and hidden from the gallery. They are not encrypted.</li>
          <li>The app keeps a list of your downloads on the device: titles, the links they came from, the page you found them on, the folders you made, how long each video or audio is and where you left it. It also stores your settings.</li>
          <li>None of this is ever sent to us or to anyone else.</li>
          <li>If you turned on Android backup, Android may include your settings in your own Google backup. The download list, the places where you left your videos, the private folder, browsing data and your Pro status are never included in backups or device-to-device transfers. We have no access to your backup.</li>
          <li>Deleting a download removes it from the list. Uninstalling the app, or clearing its data in Android settings, deletes everything the app keeps: the download list, the places where you left your videos, the settings, browsing data and the private folder. Files in Movies/neoDownloader and Music/neoDownloader stay on your device. Move anything you want to keep out of the private folder first.</li>
        </ul>

        <h2>Videos already on your device</h2>
        <ul>
          <li>You can also play videos that you did not download with the app: choose one, add a folder, or open one from another app. The app sees only the videos and folders you choose. Playing them does not change them.</li>
          <li>With Pro you can also save a copy of these videos in your folders or in the private folder. The copy is made on your device, we never receive it, and the app keeps it like any other download.</li>
          <li>The app deletes an original only when you ask for it after its copy is saved. For videos in a folder you added, Android also asks you first; on Android 10 the app does not delete them.</li>
          <li>For the last 500 of these videos, the app keeps on your device their location, how long they are, when you played them and where you left them, so that you can continue later.</li>
          <li>You can take a folder off the list at any time, and the app stops having access to it.</li>
          <li>If you open a video that lives in a cloud storage app, that app may download it. Its own privacy policy applies.</li>
        </ul>

        <h2>Browsing and downloading</h2>
        <p>The app connects only to the sites you open in its browser, the links you paste or share with it, and DuckDuckGo when you type a search in the address bar. These sites receive what any web browser sends them, such as your IP address and device type, and they may store cookies, which stay on your device. Each site handles that information under its own privacy policy.</p>
        <p>The browser uses Google Safe Browsing, built into Android System WebView, to warn you about dangerous sites. To do this, WebView may send Google shortened, hashed fragments of the addresses you visit, not the addresses themselves. The app turns off WebView&apos;s usage statistics, so WebView sends no usage reports from neoDownloader.</p>

        <h2>Purchases</h2>
        <p>neoDownloader Pro is a one-time purchase made through Google Play. Google Play processes the payment under <a href={GOOGLE_PRIVACY}>Google&apos;s privacy policy</a>. We never see your payment details. The app only asks Google Play whether your account owns Pro and keeps that answer on the device.</p>

        <h2>What we do not do</h2>
        <ul>
          <li>No accounts and no sign-in.</li>
          <li>No ads and no advertising identifiers.</li>
          <li>No analytics, crash reporting or tracking of our own.</li>
          <li>No collection of your browsing history or your downloads.</li>
          <li>No sale or sharing of personal data.</li>
        </ul>

        <h2>Permissions</h2>
        <ul>
          <li>Internet: to open the sites you visit and download the files you choose.</li>
          <li>Notifications: to show the progress of a download and tell you when it finishes. You can turn them off in Android settings. With Pro, a notification also shows the title and the controls of what keeps playing when you leave the app, on the lock screen too. Videos of the private folder never appear there.</li>
          <li>Private folder unlock: the app asks Android to confirm it is you with your fingerprint or other biometrics, or with your screen lock (PIN, pattern or password). Android handles the check, and the app never receives or stores any of it.</li>
        </ul>
        <p>The app does not request camera, microphone, contacts, location or storage permissions.</p>

        <h2>Children</h2>
        <p>neoDownloader is not directed to children and does not knowingly collect information from anyone.</p>

        <h2>Changes and contact</h2>
        <p>If this policy changes, the new version will be published at this address with a new effective date. For questions, write to <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>
    </PageShell>
  );
}
