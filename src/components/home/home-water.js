import Link from "next/link";
import React from "react";
import { ZoomTextAnimation } from "../AnimationText";

export default function HomeDefault({ ActiveIndex, handleOnClick }) {
  return (
    <div>
      {/* <!-- HOME --> */}
      <div
        className={
          ActiveIndex === 0
            ? "cavani_tm_section active animated bounceIn"
            : "cavani_tm_section active hidden animated"
        }
        id="home_"
      >
        <div className="cavani_tm_home">
          <div className="content">
            <h3 className="name">Koscrypt</h3>
            <span className="line"></span>
            <h3 className="job">
              <ZoomTextAnimation />
            </h3>
            <div className="cavani_tm_button transition_link">
              <Link href="#contact" onClick={() => handleOnClick(4)}>
                Solicita tu diagnóstico gratis
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- HOME --> */}
    </div>
  );
}
