import Head from "next/head";
import React, { useEffect } from "react";
import Modal from "react-modal";
import Preloader from "../components/Preloader";
import Footer from "./footer";
import MagicCursor from "./magic-cursor";

export default function Layout({ children }) {
  useEffect(() => {
    Modal.setAppElement("#__next");
  }, []);

  return (
    <div>
      <Head>


        <meta name="author" content="Koscrypt" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="icon" type="image/png" href="/logo.ico" />
        <link rel="shortcut icon" href="/logo.ico" />

        <title>Koscrypt: Ciberseguridad orientada a IA y guiada por IA</title>
        <meta name="title" content="Koscrypt: Ciberseguridad orientada a IA y guiada por IA" />
        <meta name="description" content="Encuentra y corrige tus riesgos de seguridad antes que los atacantes. Pentesting, auditorías y software seguro guiados por IA y validados por expertos certificados. Solicita tu diagnóstico gratuito." />
        <meta name="robots" content="index, follow" />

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
