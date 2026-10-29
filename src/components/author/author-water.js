import "particles.js/particles";
import React, { useEffect, useRef } from "react";
import heroLockSvg from "./hero-lock-svg";

// Seconds before the shackle closes when the animation replays after a menu click
const REPLAY_LOCK_AT = "1.2s";

export default function AuthorDefault({ replay }) {
  const artRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip the floating particles for people who ask for less motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const particlesJS = window.particlesJS;
    particlesJS.load("particles-js", "particlesConfig.json", function () {
    });
  }, []);

  // Reopen the padlock and lock it again every time the visitor uses the menu
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const svg = artRef.current?.querySelector("svg");
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    svg.style.setProperty("--hl-lock-at", REPLAY_LOCK_AT);
    svg.classList.remove("hl-run");
    void svg.getBoundingClientRect(); // force a style flush so the animation restarts
    svg.classList.add("hl-run");
  }, [replay]);

  return (
    <>
      <div className="author_image" aria-hidden="true">
        <div
          className="main hero_art"
          ref={artRef}
          dangerouslySetInnerHTML={{ __html: heroLockSvg }}
        ></div>
        <div className="particle_wrapper">
          <div id="particles-js" />
        </div>
      </div>
    </>
  );
}
