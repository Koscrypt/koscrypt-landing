import React,{useEffect} from 'react'
import { dataImage } from '../plugin/plugin'
import navItems from './nav-items'
import site from '../content/site'

export default function Mobilemenu({isToggled, handleOnClick}) {
  useEffect(() => {
    dataImage();
  });
    return (
        <div>
            <nav
                id="menu-movil"
                aria-label="Menú móvil"
                className={!isToggled ? "cavani_tm_mobile_menu" :  "cavani_tm_mobile_menu opened"}
                inert={!isToggled ? true : undefined}
            >
                <div className="inner">
                    <div className="wrapper">
                        <div className="avatar" aria-hidden="true">
                            <div className="image" data-img-url="img/about/2.png" />
                        </div>
                        <div className="menu_list">
                            <ul className="transition_link">
                                {navItems.map((item) => (
                                    <li key={item.id}>
                                        <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); handleOnClick(item.index); }}>
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="social">
                            <ul>
                                <li><a href={site.sameAs[0]} target="_blank" rel="noopener noreferrer" aria-label="GitHub de Koscrypt (se abre en una pestaña nueva)"><img className="svg" src="img/svg/social/github.svg" alt="" /></a></li>
                                <li><a href={site.sameAs[1]} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Koscrypt (se abre en una pestaña nueva)"><img className="svg" src="img/svg/social/linkedin.svg" alt="" /></a></li>
                            </ul>
                        </div>
                        <div className="copyright">
                            <p>Copyright © {new Date().getFullYear()} {site.legalName}</p>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}
