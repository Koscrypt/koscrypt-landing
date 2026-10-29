import Link from "next/link";
import React from "react";
import { ZoomTextAnimation } from "../AnimationText";

export default function HomeDefault({ ActiveIndex, handleOnClick }) {
  return (
    <div>
      <section
        className={
          ActiveIndex === 0
            ? "cavani_tm_section active animated bounceIn"
            : "cavani_tm_section active hidden animated"
        }
        id="inicio"
        aria-labelledby="inicio-titulo"
      >
        <div className="cavani_tm_home">
          <div className="content">
            <h1 className="name" id="inicio-titulo">Koscrypt</h1>
            <span className="line" aria-hidden="true"></span>
            <p className="job">
              <span className="sr-only">Ciberseguridad orientada a IA y guiada por IA para empresas en Colombia</span>
              <span aria-hidden="true"><ZoomTextAnimation /></span>
            </p>
            <div className="cavani_tm_button transition_link">
              <Link href="#contacto" onClick={() => handleOnClick(4)}>
                Solicita tu diagnóstico gratis
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
