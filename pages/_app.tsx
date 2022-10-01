import "../node_modules/react-modal-video/css/modal-video.css";
import "../public/css/glitch.css";
import "../public/css/plugins.css";
// import "../public/css/style-update.css";
import "../public/css/style.css";
import "../styles/globals.css";

import type { AppProps } from 'next/app'

function MyApp({ Component, pageProps }: AppProps) {
  return (
        <Component {...pageProps} />
  )
}

export default MyApp
