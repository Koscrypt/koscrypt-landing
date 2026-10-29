import React, { useState } from 'react'
import { dataImage } from '../../plugin/plugin'
import Modal from 'react-modal';
import { SVG_AiChip, SVG_Custom1, SVG_Custom2, SVG_Custom3, SVG_Custom4, SVG_Custom6 } from '../../plugin/svg';
export default function Service({ ActiveIndex }) {

    const [isOpen7, setIsOpen7] = useState(false);
    const [modalContent, setModalContent] = useState({});

    function toggleModalFour() {
        setIsOpen7(!isOpen7);
    }
    const service = [
        {
            img: "img/news/1.4.jpg",
            svg: <SVG_AiChip />,
            text: "Protegemos los sistemas de inteligencia artificial de tu empresa y usamos la IA para encontrar y corregir vulnerabilidades más rápido, siempre con la validación de expertos certificados.",
            title: "Ciberseguridad con IA",
            text1: "Seguridad orientada a la IA: evaluamos asistentes, agentes y modelos de lenguaje frente a riesgos como la inyección de prompts, la fuga de datos sensibles, el uso indebido de herramientas y la manipulación de modelos. Te ayudamos a gobernar el uso de la IA con marcos como el OWASP Top 10 para aplicaciones LLM, NIST AI RMF e ISO/IEC 42001.",
            text2: "Seguridad guiada por IA: incorporamos inteligencia artificial en nuestros análisis de vulnerabilidades, revisiones de código y pruebas de penetración para cubrir más superficie de ataque en menos tiempo y priorizar los hallazgos según su impacto real en el negocio.",
            text3: "La IA acelera el trabajo, pero no reemplaza el criterio humano: cada hallazgo es verificado por nuestro equipo antes de llegar a tu informe, para que recibas resultados confiables y accionables."
        },
        {
            img: "img/news/1.1.jpg",
            svg: <SVG_Custom2 />,
            text: "Un modelo de trabajo ágil en el que, sin necesidad de conocimientos técnicos, acompañas la construcción de tu producto y verificas que responda a tus necesidades, mientras nosotros garantizamos calidad y seguridad.",
            title: "Desarrollo como servicio",
            text1: "A partir de tus requerimientos estimamos el tiempo de desarrollo y lo organizamos en ciclos cortos.",
            text2: "Al inicio de cada ciclo planeamos contigo las funcionalidades a construir, su prioridad y sus criterios de aceptación. Cada día revisamos los avances del equipo, y puedes acompañar estas reuniones cuando lo desees.",
            text3: "Al cierre de cada ciclo revisamos las funcionalidades frente a los criterios de aceptación y auditamos su calidad y seguridad, con apoyo de herramientas de IA para revisar el código. Luego las desplegamos en pruebas o producción, según lo necesites, e iniciamos el siguiente ciclo."
        },
        {
            img: "img/news/1.2.jpg",
            svg: <SVG_Custom4 />,
            text: "¿Te preparas para una certificación o una auditoría? Te acompañamos en la planeación y en las acciones necesarias para lograrlo.",
            title: "Auditorías externas e internas",
            text1: "Nuestro equipo cuenta con certificaciones internacionales y más de 15 años de experiencia en auditorías internas y externas. Realizamos las verificaciones de tercera parte que necesitas para superar las auditorías de entes de control o de tus clientes, incluidas las que evalúan el uso responsable de la IA.",
            text2: "También te acompañamos en la verificación y el cierre de los planes de mejora y las acciones correctivas que resulten de cada auditoría.",
            text3: ""
        },
        {
            img: "img/news/1.3.jpg",
            svg: <SVG_Custom1 />,
            text: "Software diseñado para tu modelo de negocio, que automatiza procesos y eleva la productividad de tu empresa, con la opción de integrar capacidades de inteligencia artificial de forma segura.",
            title: "Software a la medida",
            text1: "Un software a la medida se ajusta a tus necesidades desde el inicio. Además, te da mayor control sobre la solución y la flexibilidad de incluir todos los procesos que tu empresa requiere.",
            text2: "La seguridad es lo primero: aplicamos buenas prácticas de seguridad en cada fase del desarrollo, auditamos la calidad a diario y, cuando integramos IA, protegemos tus datos y controlamos lo que los modelos pueden hacer.",
            text3: ""
        },
        {
            img: "img/news/1.4.jpg",
            svg: <SVG_Custom3 />,
            text: "Identificamos las vulnerabilidades de tus sistemas antes que un atacante, combinando herramientas guiadas por IA con la experiencia de especialistas certificados.",
            title: "Análisis de vulnerabilidades",
            text1: "Nuestro equipo especializado y certificado realiza análisis de vulnerabilidades técnicas, pruebas de hacking ético y pentesting que te muestran el nivel de riesgo real al que está expuesta tu organización.",
            text2: "Nuestros informes van más allá del reporte técnico: explican cómo afectaría al sistema y al proceso de negocio que soporta la explotación de cada vulnerabilidad, y priorizan qué corregir primero.",
            text3: ""
        },
        {
            img: "img/news/1.5.jpg",
            svg: <SVG_Custom6 />,
            text: "Un enfoque estructurado para identificar, analizar, evaluar y tratar los riesgos que amenazan tu negocio, incluidos los nuevos riesgos que trae la adopción de inteligencia artificial.",
            title: "Gestión de riesgos",
            text1: "Aplicamos metodologías reconocidas y probadas en cualquier sector, como ISO 31000, ISO/IEC 27005, NIST SP 800-30 y OCTAVE, y para los riesgos asociados a la IA, NIST AI RMF e ISO/IEC 23894.",
            text2: "Te ayudamos a definir el contexto de tu organización y los criterios de impacto al negocio, para implementar una metodología de riesgos que aporte valor y respalde la toma de decisiones.",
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