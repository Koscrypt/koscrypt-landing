import React,{useEffect} from 'react'
import { dataImage } from '../plugin/plugin'

export default function Mobilemenu({isToggled, handleOnClick}) {
  useEffect(() => {
    dataImage();
  });
    return (
        <div>

            {/* MOBILE MENU */}
            <div className={!isToggled ? "cavani_tm_mobile_menu" :  "cavani_tm_mobile_menu opened"} >
                <div className="inner">
                    <div className="wrapper">
                        <div className="avatar">
                            <div className="image" data-img-url="img/about/2.png" />
                        </div>
                        <div className="menu_list">
                            <ul className="transition_link">
                                <li onClick={() => handleOnClick(0)}><a >Inicio</a></li>
                                <li onClick={() => handleOnClick(1)}><a >Nosotros</a></li>
                                <li onClick={() => handleOnClick(3)}><a >Noticias</a></li>
                                <li onClick={() => handleOnClick(7)}><a >Servicios</a></li>
                                <li onClick={() => handleOnClick(4)}><a >Contacto</a></li>
                            </ul>
                        </div>
                        <div className="social">
                            <ul>
                            <li><a href="#" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/facebook.svg" alt="facebook" /></a></li>
                            <li><a href="#" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/twitter.svg" alt="twitter" /></a></li>
                            <li><a href="#" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/instagram.svg" alt="instagram" /></a></li>
                            <li><a href="https://github.com/koscrypt" target="_blank" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/github.svg" alt="github" /></a></li>
                            <li><a href="https://www.linkedin.com/company/koscrypt/" target="_blank" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/linkedin.svg" alt="linkedin" /></a></li>
                            </ul>
                        </div>
                        <div className="copyright">
                            <p>Copyright © {new Date().getFullYear()} Koscrypt S.A.S.</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* /MOBILE MENU */}


        </div>
    )
}
