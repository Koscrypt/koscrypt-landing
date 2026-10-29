import React, { useState } from 'react'
import { dataImage } from '../../plugin/plugin'
import Modal from 'react-modal';
import { CloseButton } from '../../plugin/svg';
export default function NewsDefault({ ActiveIndex }) {

    const [isOpen4, setIsOpen4] = useState(false);
    const [modalContent, setModalContent] = useState({});

    function toggleModalFour() {
        setIsOpen4(!isOpen4);
    }
    function openArticle(item) {
        setModalContent(item);
        setIsOpen4(true);
    }
    const news = [
        {
            img: "img/news/desarrollo-seguro-software.jpg",
            tag: "Vulnerabilidad crítica en PHP",
            date: "Octubre 28, 2026",
            title: "PHP2Shell: vulnerabilidades críticas en PHP permiten tomar control de servidores web sin autenticación",
            text1: `El 21 de octubre de 2026 el equipo de PHP publicó parches de emergencia para dos vulnerabilidades críticas conocidas como «PHP2Shell»: CVE-2026-109618 y CVE-2026-109619, ambas con una puntuación de 9.2 en CVSS v4.0. Las dos permiten que un atacante, sin necesidad de credenciales, ejecute código de forma remota en el servidor. Afectan a cualquier instalación de PHP que atienda peticiones web, ya sea con Apache (mod_php), PHP-FPM, php-cgi, FrankenPHP o LiteSpeed, en las versiones anteriores a 8.2.35, 8.3.36, 8.4.27 y 8.5.12. Eso incluye sitios en WordPress, tiendas en línea y aplicaciones empresariales construidas sobre PHP.`,
            text2: `El riesgo es real y actual: AWS detectó intentos de explotación desde el 17 de octubre, antes incluso de que la falla se hiciera pública, y el 26 de octubre la agencia de ciberseguridad de Estados Unidos (CISA) incluyó ambas vulnerabilidades en su catálogo de fallas explotadas activamente. La recomendación es clara: actualizar de inmediato a PHP 8.5.12, 8.4.27, 8.3.36 u 8.2.35, empezando por los sistemas expuestos a internet. Si un servidor no puede actualizarse de inmediato, o usa una versión sin soporte (8.1 o anterior), debe aislarse o desconectarse. Mientras tanto, desactivar session.upload_progress.enabled, revisar la configuración de memory_limit y filtrar el tráfico con un firewall de aplicaciones web reduce la exposición, aunque solo el parche corrige el problema. Además, el 23 de octubre se reveló una tercera falla, CVE-2026-115560, que aún no tiene parche y se mitiga desactivando esa misma función de progreso de carga.`,
            text3: `En Koscrypt estamos preparados para aplicar el parche correctivo en tus servidores. Inventariamos todas las instalaciones de PHP de tu organización, incluidas las que vienen dentro de otros productos o contenedores; aplicamos la actualización con un plan de pruebas para que tus aplicaciones sigan funcionando, y aplicamos las mitigaciones temporales donde no se pueda actualizar todavía. También revisamos tus registros en busca de señales de compromiso, como procesos de PHP que abren una consola o descargan herramientas. Escríbenos y solicita tu diagnóstico gratuito: te ayudamos a saber hoy mismo si estás expuesto.`
        },
        {
            img: "img/news/1.3.jpg",
            tag: "Actualización urgente de .NET",
            date: "Octubre 27, 2026",
            title: "Microsoft publica una actualización de emergencia para .NET por una falla crítica en la descompresión Brotli",
            text1: `El 25 de octubre de 2026 Microsoft lanzó una actualización fuera de su ciclo habitual para .NET 8, 9, 10 y 11. La falla principal, CVE-2026-111497 (CVSS 9.2), es un desbordamiento de búfer en la descompresión Brotli que un atacante sin autenticación podría aprovechar para leer o corromper la memoria del proceso, con riesgo de fuga de información, caída del servicio o escalamiento de privilegios. Afecta a todos los sistemas operativos.`,
            text2: `La misma actualización corrige otras tres vulnerabilidades, entre ellas dos que el parche de octubre no había resuelto por completo. Según el tipo de despliegue, hay que instalar el nuevo runtime y reiniciar la aplicación, volver a compilar y publicar las aplicaciones autocontenidas, o reconstruir las imágenes de contenedor con la versión corregida.`,
            text3: `Si tu empresa tiene aplicaciones en .NET, te ayudamos a identificar qué servicios dependen de las versiones afectadas y a desplegar la actualización sin interrumpir tu operación.`
        },
        {
            img: "img/news/1.4.jpg",
            tag: "Firewalls WatchGuard",
            date: "Octubre 28, 2026",
            title: "WatchGuard corrige siete vulnerabilidades críticas en los firewalls Firebox",
            text1: `El 27 de octubre de 2026 WatchGuard publicó correcciones para 18 vulnerabilidades en Fireware OS, el sistema de sus firewalls Firebox. Siete de ellas son críticas, con puntuaciones entre 9.1 y 9.5, y varias permiten ejecutar código de forma remota sin autenticación, a través de componentes como WireGuard, el servicio de autenticación con Active Directory, el proxy SIP y el portal de acceso.`,
            text2: `Las correcciones están disponibles en Fireware OS 2026.4 y 12.12.4, y en la versión 12.5.22 para los equipos T15 y T35. Hasta ahora no se ha reportado explotación activa, pero el firewall es la puerta de entrada de la red y una falla en él compromete todo lo que protege.`,
            text3: `Si tu red depende de un Firebox, revisamos contigo la versión instalada, planificamos la actualización en una ventana de mantenimiento y verificamos que las reglas y las VPN sigan funcionando después del cambio.`
        },
    ]
    return (
        <>
            {/* <!-- NEWS --> */}
            <div className={ActiveIndex === 3 ? "cavani_tm_section active animated bounceIn" : "cavani_tm_section hidden animated"} id="news_">

                <div className="section_inner">
                    <div className="cavani_tm_news">
                        <div className="cavani_tm_title">
                            <span>Últimas noticias</span>
                        </div>
                        <div className="news_list">
                            <ul>
                                {news.map((item, i) => (
                                    <li key={i}>
                                        <div className="list_inner" onClick={() => openArticle(item)}>
                                            <div className="image">
                                                <img src="img/thumbs/4-3.jpg" alt={item.tag} />
                                                <div className="main" data-img-url={item.img}></div>
                                            </div>
                                            <div className="details">
                                                <div className="metabox">
                                                    <div className="info">
                                                        <h3 className="category">{item.tag}</h3>
                                                        <span className="date">{item.date}</span>
                                                    </div>
                                                    <div className="title">
                                                        <h1><a href="#" onClick={(e) => e.preventDefault()}>{item.title}</a></h1>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="news_hidden_details">
                                                <div className="news_popup_informations">
                                                    <div className="text">
                                                        <p> {item.text1}</p>
                                                        <p> {item.text2}</p>
                                                        <p> {item.text3}</p>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </li>))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- NEWS --> */}

            {modalContent && (
                <Modal
                    isOpen={isOpen4}
                    onRequestClose={toggleModalFour}
                    contentLabel="My dialog"
                    className="mymodal"
                    overlayClassName="myoverlay"
                    closeTimeoutMS={300}
                    openTimeoutMS={300}
                >
                    <div className="cavani_tm_modalbox opened">
                        <div className="box_inner">
                            <div className="close" onClick={toggleModalFour} >
                                <a href="#"><i className="icon-cancel"></i></a>
                            </div>
                            <div className="description_wrap">
                                <div className="news_popup_informations">
                                    <div className="image">
                                        <img src="img/thumbs/4-2.jpg" alt="" />
                                        <div className="main" data-img-url={modalContent.img} style={{ backgroundImage: `url(${modalContent.img})` }} />
                                    </div>
                                    <div className="details">
                                        <h4>{modalContent.tag}</h4>
                                        <h2>{modalContent.title}</h2>
                                    </div>
                                    <div className="text">
                                        {modalContent.text1}
                                    </div>
                                    <div className="text">
                                        {modalContent.text2}
                                    </div>
                                    <div className="text">
                                        {modalContent.text3}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal>
            )}
        </>
    )
}