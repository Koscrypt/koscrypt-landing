import React from 'react'

export default function TopBar({toggleTrueFalse, isToggled}) {

    return (
        <div>
            <div className="cavani_tm_topbar">
                <div className="topbar_inner">
                    <div className="logo">
                        <a href="#inicio" aria-label="Koscrypt, ir al inicio"><img src="/img/logo/koscrypt-logo-light.svg" alt="Koscrypt" /></a>
                    </div>
                    <div className="trigger">
                        <button
                            type="button"
                            onClick={toggleTrueFalse}
                            className={!isToggled ? "hamburger hamburger--slider" : "hamburger hamburger--slider is-active"}
                            aria-label={isToggled ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isToggled}
                            aria-controls="menu-movil"
                        >
                            <span className="hamburger-box">
                                <span className="hamburger-inner"></span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
