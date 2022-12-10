import React from 'react'
import Link from 'next/link'

export default function Header({ handleOnClick, ActiveIndex }) {

    return (
        <div>
            {/* HEADER */}
            <div className="cavani_tm_header">
                <div className="logo">
                    {// eslint-disable-next-line @next/next/no-html-link-for-pages
                        <a href="/"><img src="img/logo/dark.png" alt="Koscrypt" /></a>
                    }
                </div>
                <div className="menu">
                    <ul className="transition_link">
                        <li onClick={() => handleOnClick(0)}><a className={ActiveIndex === 0 ? "active" : ""}>Inicio</a></li>
                        <li onClick={() => handleOnClick(1)}><a className={ActiveIndex === 1 ? "active" : ""}>Nosotros</a></li>
                        <li onClick={() => handleOnClick(7)}><a className={ActiveIndex === 7 ? "active" : ""}>Servicios</a></li>
                        <li onClick={() => handleOnClick(3)}><a className={ActiveIndex === 3 ? "active" : ""}>Noticias</a></li>
                        <li onClick={() => handleOnClick(4)}><a className={ActiveIndex === 4 ? "active" : ""}>Contacto</a></li>
                    </ul>
                    {/* <span className="ccc" /> */}
                </div>
            </div>
            {/* /HEADER */}

        </div>
    )
}
