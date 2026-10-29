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
            text: "Tu producto digital, construido más rápido y seguro desde el primer día. Nuestro equipo trabaja guiado por IA y tú ves avances reales en cada ciclo, sin necesidad de saber programar.",
            title: "Desarrollo como servicio",
            text1: "Convertimos tus requerimientos en un plan claro de entregas cortas, con tiempos estimados desde el inicio. La IA acelera el análisis, el código y las pruebas; nuestros desarrolladores toman cada decisión y responden por la calidad.",
            text2: "En cada ciclo defines con nosotros qué se construye primero y cómo se aprueba. Puedes seguir el avance día a día, así que nunca pierdes el control de tu inversión.",
            text3: "Antes de cada entrega, revisamos el código con herramientas de IA y lo validamos manualmente para que llegue a producción sin fallas de seguridad. Tú decides cuándo y dónde se despliega."
        },
        {
            img: "img/news/1.2.jpg",
            svg: <SVG_Custom4 />,
            text: "Llega a tu certificación o auditoría con todo en orden. Con IA revisamos tus evidencias en menos tiempo y te decimos qué corregir antes de que lo encuentre el auditor.",
            title: "Auditorías externas e internas",
            text1: "Contamos con más de 15 años de experiencia y certificaciones internacionales en auditoría. Hacemos las verificaciones de tercera parte que necesitas para superar las revisiones de entes de control y de tus clientes.",
            text2: "Usamos IA para revisar documentación, políticas y evidencias frente a la norma y encontrar brechas que a simple vista pasan inadvertidas. Nuestros auditores confirman cada hallazgo, así que solo recibes lo que de verdad importa.",
            text3: "Y no te dejamos solo después del informe: te acompañamos hasta cerrar cada plan de mejora y acción correctiva."
        },
        {
            img: "img/news/1.3.jpg",
            svg: <SVG_Custom1 />,
            text: "Software hecho a la medida de tu negocio para automatizar procesos y ganar productividad, desarrollado con IA y con la seguridad integrada desde el diseño.",
            title: "Software a la medida",
            text1: "Deja de adaptar tu empresa a herramientas genéricas. Construimos la solución alrededor de tus procesos, con control total sobre lo que se desarrolla y la flexibilidad de crecer cuando lo necesites.",
            text2: "La seguridad no es un añadido al final: aplicamos buenas prácticas en cada fase, la IA revisa el código para detectar fallas a tiempo y nuestro equipo audita la calidad todos los días.",
            text3: ""
        },
        {
            img: "img/news/1.4.jpg",
            svg: <SVG_Custom3 />,
            text: "Encuentra tus vulnerabilidades antes que un atacante. Pruebas guiadas por IA que cubren más en menos tiempo, con cada hallazgo confirmado por especialistas certificados.",
            title: "Análisis de vulnerabilidades",
            text1: "Hacemos análisis de vulnerabilidades, hacking ético y pentesting guiados por IA. Así cubrimos más superficie de ataque en menos tiempo y te mostramos el riesgo real al que está expuesta tu organización.",
            text2: "La IA acelera el trabajo; nuestros especialistas comprueban cada hallazgo. Sin falsos positivos que te hagan perder tiempo, solo riesgos reales y explotables.",
            text3: "Nuestros informes hablan el idioma de tu negocio: explican qué podría pasar si alguien explota cada vulnerabilidad y te dicen qué corregir primero."
        },
        {
            img: "img/news/1.5.jpg",
            svg: <SVG_Custom6 />,
            text: "Decide con datos, no con suposiciones. Con IA identificamos y priorizamos los riesgos que más pueden afectar a tu negocio, para que inviertas en seguridad donde realmente importa.",
            title: "Gestión de riesgos",
            text1: "Trabajamos con metodologías reconocidas en todos los sectores, como ISO 31000, ISO/IEC 27005, NIST SP 800-30 y OCTAVE.",
            text2: "La IA procesa la información de tus activos, amenazas e incidentes para ordenar los riesgos según su impacto. Con nuestro equipo defines el contexto y los criterios de tu organización, y obtienes un plan de tratamiento claro para la gerencia.",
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