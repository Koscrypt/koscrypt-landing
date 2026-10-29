import "particles.js/particles";
import React, { useEffect } from "react";

export default function AuthorDefault() {
  useEffect(() => {
    // Skip the floating particles for people who ask for less motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const particlesJS = window.particlesJS;
    particlesJS.load("particles-js", "particlesConfig.json", function () {
    });
  }, []);

  return (
    <>
      <div className="author_image" aria-hidden="true">
        <div
          className="main"
          style={{ backgroundImage: `url(img/about/hero-lock.svg)` }}
        ></div>
        <div className="particle_wrapper">
          <div id="particles-js" />
        </div>
      </div>
    </>
  );
}
