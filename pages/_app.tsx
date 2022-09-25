import '../styles/globals.css'
import Head from 'next/head'
import type { AppProps } from 'next/app'

function MyApp({ Component, pageProps }: AppProps) {

  return (
    <>
      <Head>
        <title>Apper: Tú pones las ideas, nosotros la tecnología</title>
        <meta name="description" content="Tú pones las ideas, nosotros la tecnología" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
