import React from "react";
import PageShell from "../../src/components/neoscanner/page-shell";
import styles from "../../styles/neoscanner.module.css";

const CONTACT = "admin@koscrypt.com";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const NAV = {
  label: "neoControl",
  links: [{ href: "/neocontrol/privacy/", text: "neoControl · Privacidad" }],
};

export default function NeoControlPrivacy() {
  return (
    <PageShell
      title="neoControl: política de privacidad · privacy policy"
      description="Política de privacidad de neoControl, el control remoto Wi-Fi para televisores de Koscrypt. Todo se queda en tu red local."
      path="/neocontrol/privacy/"
      nav={NAV}
    >
      <nav className={styles.languages} aria-label="Idioma · Language">
        <a href="#es">Español</a>
        <a href="#en">English</a>
      </nav>

      <section id="es" lang="es" className={styles.section}>
        <h1>Política de privacidad de neoControl</h1>
        <p className={styles.meta}>Vigente desde el 22 de diciembre de 2026 · Publicada por Koscrypt</p>

        <p>neoControl convierte tu teléfono Android en un control remoto para los televisores de tu red Wi-Fi. No tiene cuentas, ni anuncios, ni servidores propios. Esta política explica qué pasa con tu información cuando la usas.</p>

        <h2>Todo se queda en tu red local</h2>
        <ul>
          <li>La app solo se comunica con los televisores de tu propia red Wi-Fi. Para encontrarlos, envía mensajes de búsqueda en esa red y lee las respuestas de los televisores. Para encender un televisor, envía un mensaje Wake-on-LAN en la misma red.</li>
          <li>Los botones que pulsas, el texto que escribes y las apps que abres en el televisor van directamente de tu teléfono al televisor. Nada pasa por nosotros ni por nadie más.</li>
          <li>Si duplicas tu pantalla (Pro, en televisores LG y Samsung), la imagen y el sonido de tu teléfono van directamente de tu teléfono al televisor, cifrados, por tu Wi-Fi. Esto solo ocurre después de que lo inicies y aceptes el aviso de Android, y una notificación queda visible hasta que lo detengas. Todo lo que aparezca en tu pantalla se ve en el televisor, también las notificaciones. Nada se graba ni se guarda, ni en el teléfono ni en ningún otro lugar.</li>
        </ul>

        <h2>Qué guarda la app en tu teléfono</h2>
        <ul>
          <li>Los televisores que emparejaste: su nombre, modelo, plataforma, dirección de red y, cuando el televisor la indica, su dirección física (MAC), que hace falta para encenderlo.</li>
          <li>Las claves de emparejamiento que cada televisor da a la app, cifradas con una clave guardada en el Android Keystore, y los certificados que sirven para reconocer de nuevo cada televisor.</li>
          <li>Tus apps favoritas y tus macros de cada televisor.</li>
        </ul>
        <p>Esta información no se incluye en las copias de seguridad de Android en la nube ni en las transferencias entre dispositivos, y se borra al desinstalar la app. Al olvidar un televisor en la app se borra lo que había guardado de él.</p>

        <h2>Compras</h2>
        <p>neoControl Pro es una compra única a través de Google Play. Google Play procesa el pago según la <a href={GOOGLE_PRIVACY}>política de privacidad de Google</a>. Nunca vemos tus datos de pago. La app solo pregunta a Google Play si tu cuenta tiene Pro y guarda esa respuesta en el dispositivo.</p>
        <p>La compra usa la biblioteca Play Billing de Google. Para diagnosticar problemas, esta biblioteca envía a Google información técnica sobre la app y el dispositivo. Google la envía cifrada y no ha publicado su contenido exacto. La app nunca le pasa tus televisores, tus claves de emparejamiento ni nada de lo que escribes.</p>

        <h2>Ajustes</h2>
        <p>Tus ajustes, como el tema o si el control en las notificaciones está activado, se guardan en el dispositivo y pueden incluirse en tu copia de seguridad de Android, que controlas tú con tu cuenta de Google.</p>

        <h2>Lo que no hacemos</h2>
        <ul>
          <li>Sin cuentas ni inicio de sesión.</li>
          <li>Sin anuncios ni identificadores publicitarios.</li>
          <li>Sin analítica, informes de fallos ni seguimiento propios.</li>
          <li>No vendemos ni compartimos datos personales.</li>
        </ul>

        <h2>Permisos</h2>
        <ul>
          <li><strong>Red local y Wi-Fi:</strong> para encontrar los televisores de tu Wi-Fi, conectarse a ellos, reconectarse cuando vuelve el Wi-Fi y encenderlos.</li>
          <li><strong>Internet:</strong> Android lo exige para cualquier conexión de red, también para las conexiones con los televisores de tu casa. La app no abre ninguna conexión con servidores propios.</li>
          <li><strong>Notificaciones:</strong> para mostrar el control en las notificaciones, si lo activas (Pro), y el aviso de que tu pantalla se está compartiendo.</li>
          <li><strong>Grabar audio:</strong> se pide solo cuando duplicas tu pantalla, para enviar al televisor el sonido que reproduce tu teléfono. La app nunca escucha el micrófono. Si lo rechazas, el televisor muestra la imagen sin sonido.</li>
          <li><strong>Servicio en primer plano y mantener activo el Wi-Fi:</strong> para seguir compartiendo tu pantalla mientras usas otras apps.</li>
          <li><strong>Ejecutar al iniciar:</strong> para volver a mostrar el control en las notificaciones después de reiniciar el teléfono, si lo activaste.</li>
        </ul>
        <p>La app no pide permisos de ubicación, contactos, cámara ni almacenamiento.</p>

        <h2>Menores</h2>
        <p>neoControl no está dirigida a menores y no recoge a sabiendas información de nadie.</p>

        <h2>Cambios y contacto</h2>
        <p>Si esta política cambia, la nueva versión se publicará en esta dirección con una nueva fecha de vigencia. Para cualquier consulta, escribe a <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>

      <section id="en" lang="en" className={styles.section}>
        <h1>neoControl privacy policy</h1>
        <p className={styles.meta}>Effective December 22, 2026 · Published by Koscrypt</p>

        <p>neoControl turns your Android phone into a remote for the TVs on your Wi-Fi. It has no accounts, no ads and no servers of its own. This policy explains what happens to your information when you use it.</p>

        <h2>Everything stays on your local network</h2>
        <ul>
          <li>The app talks only to the TVs on your own Wi-Fi network. To find them, it sends discovery messages on that network and reads the TVs&apos; answers. To turn a TV on, it sends a Wake-on-LAN message on the same network.</li>
          <li>The buttons you press, the text you type and the apps you open on the TV go straight from your phone to the TV. Nothing goes through us or anyone else.</li>
          <li>If you mirror your screen (Pro, on LG and Samsung TVs), the picture and the sound of your phone go straight from your phone to the TV, encrypted, over your Wi-Fi. This only happens after you start it and accept Android&apos;s own prompt, and a notification stays visible until you stop it. Everything on your screen is shown on the TV, notifications included. Nothing is recorded or stored, on the phone or anywhere else.</li>
        </ul>

        <h2>What the app stores on your phone</h2>
        <ul>
          <li>The TVs you paired: their name, model, platform, network address and, when the TV reports it, its hardware (MAC) address, which is needed to turn it on.</li>
          <li>The pairing keys that each TV gives the app, encrypted with a key kept in the Android Keystore, and the certificates used to recognize each TV again.</li>
          <li>Your favorite apps and macros for each TV.</li>
        </ul>
        <p>This information is excluded from Android cloud backups and device-to-device transfers, and uninstalling the app deletes it. Forgetting a TV in the app deletes what was stored for it.</p>

        <h2>Purchases</h2>
        <p>neoControl Pro is a one-time purchase made through Google Play. Google Play processes the payment under <a href={GOOGLE_PRIVACY}>Google&apos;s privacy policy</a>. We never see your payment details. The app only asks Google Play whether your account owns Pro and keeps that answer on the device.</p>
        <p>The purchase uses Google&apos;s Play Billing Library. To diagnose problems, this library sends Google technical information about the app and the device. Google sends it encrypted and has not published its exact contents. The app never passes your TVs, pairing keys or anything you type to it.</p>

        <h2>Settings</h2>
        <p>Your settings, such as the theme and whether the notification remote is on, are stored on the device and may be included in your Android backup, which is controlled by you and your Google account.</p>

        <h2>What we do not do</h2>
        <ul>
          <li>No accounts and no sign-in.</li>
          <li>No ads and no advertising identifiers.</li>
          <li>No analytics, crash reporting or tracking of our own.</li>
          <li>No sale or sharing of personal data.</li>
        </ul>

        <h2>Permissions</h2>
        <ul>
          <li><strong>Local network and Wi-Fi:</strong> to find the TVs on your Wi-Fi, connect to them, reconnect when the Wi-Fi comes back and turn them on.</li>
          <li><strong>Internet:</strong> Android requires it for any network connection, including those to the TVs at home. The app opens no connection to servers of its own.</li>
          <li><strong>Notifications:</strong> to show the remote in your notifications, if you turn it on (Pro), and the notice that your screen is being shared.</li>
          <li><strong>Record audio:</strong> asked only when you mirror your screen, to send the sound your phone plays to the TV. The app never listens to the microphone. If you refuse, the TV shows the picture without sound.</li>
          <li><strong>Foreground service and keeping the Wi-Fi awake:</strong> to go on sharing your screen while you use other apps.</li>
          <li><strong>Run at startup:</strong> to show the notification remote again after the phone restarts, if you turned it on.</li>
        </ul>
        <p>The app does not request location, contacts, camera or storage permissions.</p>

        <h2>Children</h2>
        <p>neoControl is not directed to children and does not knowingly collect information from anyone.</p>

        <h2>Changes and contact</h2>
        <p>If this policy changes, the new version will be published at this address with a new effective date. For questions, write to <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      </section>
    </PageShell>
  );
}
