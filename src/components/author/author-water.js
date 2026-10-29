import "particles.js/particles";
import React, { useEffect } from "react";

export default function AuthorDefault() {
  useEffect(() => {
    const particlesJS = window.particlesJS;
    particlesJS.load("particles-js", "particlesConfig.json", function () {
    });
  }, []);

  return (
    <>
      <div className="author_image">
        <div
          className="main"
          role="img"
          aria-label="Ciudad isométrica formada por chips y pistas de circuito"
          style={{ backgroundImage: `url(img/about/pcb-city.svg)` }}
        ></div>
        <div className="particle_wrapper">
          <div id="particles-js" />
        </div>
      </div>
    </>
  );
}
