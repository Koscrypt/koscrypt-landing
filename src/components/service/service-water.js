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
            text: "Proponemos un modelo de trabajo ágil en el que el cliente sin necesidad de tener conocimientos de desarrollo puede acompañar la creación de su producto de software verificando que se ajuste realmente a sus necesidades, mientras nosotros garantizamos calidad y seguridad.",
            title: "Desarrollo como servicio",
            text1: "De acuerdo a los requerimientos de realiza un estimado de tiempo, (ciclos de desarrollo).",
            text2: "Al inicio de cada fase de desarrollo se realiza una reunión de planeación con el cliente en la que se estimarán las funcionalidades a desarrollar durante ese ciclo, y se les dará una prioridad y unos criterios de aceptación. En el día a día se tiene una reunión diaria para medir los avances en el producto del día anterior, a esta reunión puede asistir el cliente para escuchar los avances. ",
            text3: "Al final del ciclo se hace una revisión general de las funcionalidades auditando calidad y seguridad ademas de criterios de aceptación. Las nuevas funcionalidades son desplegadas a entornos de prueba o producción de acuerdo a las necesidades del cliente , se inicia un nuevo ciclo."
        },
        {
            img: "img/news/1.2.jpg",
            svg: <SVG_Custom4 />,
            text: "Tiene metas de prepararse para una certificación o una auditoría? lo acompañamos en la planeacion y las acciones necesarias para lograrlo.",
            title: "Auditorias externas e internas",
            text1: "Contamos con personal ampliamente calificado con certificaciones internacionales y experiencia de más de 15 años en auditorías internas y externas para realizar las verificaciones de tercera parte que usted necesita para conseguir su meta de superar las auditorías que las entidades de vigilancia o sus clientes realizan.",
            text2: "Haremos también el acompañamiento y verificación para el cierre de planes de mejora o acciones correctivas resultantes de las distintas auditorías.",
            text3: ""
        },
        {
            img: "img/news/1.3.jpg",
            svg: <SVG_Custom1 />,
            text: "El desarrollo de software a la medida es una elaboración personalizada de acuerdo a las necesidades que tenga tu modelo de negocio, con el objetivo principal de automatizar procesos dentro de la compañía y elevar su productividad. ",
            title: "Software a la medida",
            text1: "La principal ventaja que tendrás en tu negocio con un software desarrollado a la medida es que se ajusta a tus necesidades específicas desde el inicio. Otras ventajas son mayor control sobre la solución a desarrollar, flexibilidad para incluir todos los procesos que requiera la empresa.",
            text2: "La Seguridad es lo primero, por eso nuestro ciclo de desarrollo cumple con mejores prácticas de seguridad informática en cada una de sus fases, además contamos con practicas de auditoria interna de calidad diariamente.",
            text3: ""
        },
        {
            img: "img/news/1.4.jpg",
            svg: <SVG_Custom3 />,
            text: "El análisis de vulnerabilidades es usado para aumentar la seguridad del entorno de trabajo evitando que se produzcan posibles ataques. Es utilizado para identificar vulnerabilidades en los sistemas tecnologicos.",
            title: "Analisis de vulnerabilidades",
            text1: "Contamos con personal ampliamente especializado y certificado para realizar análisis de vulnerabilidades técnicas, pruebas de Ethical Hacking y pentesting que le permitirán tener una idea del nivel de riesgo al que está expuesto su organización.",
            text2: "Nuestros informes no se limitan a un simple reporte técnico, van más allá y analizan cómo en caso que un atacante logre la explotación de una o varias vulnerabilidades, se afectará el sistema y el proceso de negocio que éste soporta.",
            text3: ""
        },
        {
            img: "img/news/1.5.jpg",
            svg: <SVG_Custom6 />,
            text: "La gestión de riesgos es un enfoque estructurado para manejar la incertidumbre relativa a una amenaza a través de una secuencia de actividades humanas que incluyen la identificación, el análisis y la evaluación de riesgo, para luego establecer las estrategias de su tratamiento utilizando recursos gerenciales.",
            title: "Gestion de riesgos",
            text1: "Brindamos a nuestros clientes gran experiencia en los procesos de identificación, análisis, evaluación y tratamiento de riesgos usando metodologías ampliamente reconocidas y comprobadas en cualquier sector entre las cuales podemos mencionar ISO 31000, Octave, NIST 800-30, ISO 27005 entre otras.",
            text2: "Apoyamos a nuestros clientes a definir el contexto de su organización y los criterios de impacto al negocio con el fin de apoyar en la implementación de la metodología de riesgos que aporte al negocio y que apoye en la toma de decisiones.",
            text3: " "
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
                                            <h3 className="title" onClick={toggleModalFour}>{item.title}</h3>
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