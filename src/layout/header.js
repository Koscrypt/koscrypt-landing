import React from 'react'
import navItems from './nav-items'

export default function Header({ handleOnClick, ActiveIndex }) {

    return (
        <div>
            <header className="cavani_tm_header">
                <div className="logo">
                    {// eslint-disable-next-line @next/next/no-html-link-for-pages
                        <a href="/" aria-label="Koscrypt, ir al inicio"><img src="/img/logo/koscrypt-logo-light.svg" alt="Koscrypt" /></a>
                    }
                </div>
                <nav className="menu" aria-label="Principal">
                    <ul className="transition_link">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    className={ActiveIndex === item.index ? "active" : ""}
                                    aria-current={ActiveIndex === item.index ? "true" : undefined}
                                    onClick={(e) => { e.preventDefault(); handleOnClick(item.index); }}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>
        </div>
    )
}
