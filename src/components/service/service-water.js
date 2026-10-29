import React, { useState } from 'react'
import { dataImage } from '../../plugin/plugin'
import Modal from 'react-modal';
import { SVG_Custom1, SVG_Custom2, SVG_Custom3, SVG_Custom4, SVG_Custom5, SVG_Custom6 } from '../../plugin/svg';
export default function Service({ ActiveIndex }) {

    const [isOpen7, setIsOpen7] = useState(false);
    const [modalContent, setModalContent] = useState({});

    function toggleModalFour() {
        setIsOpen7(!isOpen7);
    }
    const service = [
        {
            img: "img/news/1.1.jpg",
            svg: <SVG_Custom2 />,
            text: "Un modelo de trabajo ágil y guiado por IA en el que, sin necesidad de conocimientos técnicos, acompañas la construcción de tu producto, mientras nosotros garantizamos calidad y seguridad.",
            title: "Desarrollo como servicio",
            text1: "A partir de tus requerimientos estimamos el tiempo de desarrollo y lo organizamos en ciclos cortos. Usamos IA para acelerar el análisis de requerimientos, la escritura de código y las pruebas, siempre bajo el control de nuestro equipo.",
            text2: "Al inicio de cada ciclo planeamos contigo las funcionalidades a construir, su prioridad y sus criterios de aceptación. Cada día revisamos los avances del equipo, y puedes acompañar estas reuniones cuando lo desees.",
            text3: "Al cierre de cada ciclo revisamos las funcionalidades frente a los criterios de aceptación y auditamos su calidad y seguridad con revisiones de código guiadas por IA y validadas por nuestros desarrolladores. Luego las desplegamos en pruebas o producción, según lo necesites, e iniciamos el siguiente ciclo."
        },
        {
            img: "img/news/1.2.jpg",
            svg: <SVG_Custom4 />,
            text: "¿Te preparas para una certificación o una auditoría? Te acompañamos con un proceso guiado por IA que agiliza la revisión de evidencias y la planeación de las acciones necesarias.",
            title: "Auditorías externas e internas",
            text1: "Nuestro equipo cuenta con certificaciones internacionales y más de 15 años de experiencia en auditorías internas y externas. Realizamos las verificaciones de tercera parte que necesitas para superar las auditorías de entes de control o de tus clientes.",
            text2: "Usamos IA para analizar documentación, políticas y evidencias en menos tiempo y detectar brechas frente a la norma. Cada hallazgo es revisado por nuestros auditores antes de llegar a tu informe.",
            text3: "También te acompañamos en la verificación y el cierre de los planes de mejora y las acciones correctivas que resulten de cada auditoría."
        },
        {
            img: "img/news/1.3.jpg",
            svg: <SVG_Custom1 />,
            text: "Software diseñado para tu modelo de negocio y construido con un ciclo de desarrollo guiado por IA, que automatiza procesos y eleva la productividad de tu empresa.",
            title: "Software a la medida",
            text1: "Un software a la medida se ajusta a tus necesidades desde el inicio. Además, te da mayor control sobre la solución y la flexibilidad de incluir todos los procesos que tu empresa requiere.",
            text2: "La seguridad es lo primero: aplicamos buenas prácticas de seguridad en cada fase del desarrollo, usamos IA para revisar el código y detectar fallas a tiempo, y nuestro equipo audita la calidad a diario.",
            text3: ""
        },
        {
            img: "img/news/1.4.jpg",
            svg: <SVG_Custom3 />,
            text: "Identificamos las vulnerabilidades de tus sistemas antes que un atacante, con análisis guiados por IA y la experiencia de especialistas certificados.",
            title: "Análisis de vulnerabilidades",
            text1: "Nuestro equipo especializado y certificado realiza análisis de vulnerabilidades técnicas, pruebas de hacking ético y pentesting guiados por IA, que cubren más superficie de ataque en menos tiempo y te muestran el nivel de riesgo real al que está expuesta tu organización.",
            text2: "Nuestros informes van más allá del reporte técnico: explican cómo afectaría al sistema y al proceso de negocio que soporta la explotación de cada vulnerabilidad, y priorizan qué corregir primero.",
            text3: "Cada hallazgo identificado con IA es verificado por nuestros especialistas antes de llegar a tu informe."
        },
        {
            img: "img/news/1.5.jpg",
            svg: <SVG_Custom6 />,
            text: "Un enfoque estructurado y guiado por IA para identificar, analizar, evaluar y tratar los riesgos que amenazan tu negocio.",
            title: "Gestión de riesgos",
            text1: "Aplicamos metodologías reconocidas y probadas en cualquier sector, como ISO 31000, ISO/IEC 27005, NIST SP 800-30 y OCTAVE.",
            text2: "Usamos IA para procesar la información de activos, amenazas e incidentes y priorizar los riesgos según su impacto. Además, te ayudamos a definir el contexto de tu organización y los criterios de impacto al negocio para respaldar la toma de decisiones.",
            text3: ""
        }
    ]
    return (
        <div>
            {/* <!-- NEWS --> */}
            <div className={ActiveIndex === 7 ? "cavani_tm_section active animated bounceIn" : "cavani_tm_section hidden animated"} id="news_">
            <div className="section_inner">
                    <div className="cavani_tm_service">
                        <div className="cavani_tm_title">
                            <span>Servicios</span>
                        </div>
                        <div className="service_list">
                            <ul>
                                {service.map((item, i) => (
                                    <li key={i}>
                                        <div className="list_inner" onClick={toggleModalFour}>
                                            {item.svg}
                                            <h2 className="title" onClick={toggleModalFour}>{item.title}</h2>
                                            <p className="text">{item.text}</p>
                                            <a className="cavani_tm_full_link" href="#" onClick={() => setModalContent(item)} />
                                            <img className="popup_service_image" src={item.img} alt="Servicios de tecnologia" />
                                            <div className="service_hidden_details">
                                                <div className="service_popup_informations">
                                                    <div className="descriptions">
                                                        <p>{item.text1}</p>
                                                        <p>{item.text2}</p>
                                                        <p>{item.text3}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
            {/* <!-- NEWS --> */}

            {modalContent && (
                <Modal
                    isOpen={isOpen7}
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
                                <div className="service_popup_informations">
                                    <div className="image">
                                        <img src="img/thumbs/4-2.jpg" alt="Desarollo" />
                                        <div className="main" data-img-url="img/news/1.jpg" style={{ backgroundImage: `url(${modalContent.img})` }} />
                                    </div>
                                    <div className="details">
                                        <span>{modalContent.tag}</span>
                                        <h3>{modalContent.title}</h3>
                                    </div>
                                    <div className="descriptions">
                                        <p>{modalContent.text1}</p>
                                        <p>{modalContent.text2}</p>
                                        <p>{modalContent.text3}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    )
}