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
    const news = [
        {
            img: "img/news/almacenamiento-en-la-nube.webp",
            tag: "Desarrollo en la nube",
            date: "Diciembre 10, 2022",
            title: "Cómo el desarrollo en la nube supera a los servidores físicos: ventajas y beneficios",
            text1: `El desarrollo en nube ofrece varias ventajas sobre el uso de servidores físicos. Una de las principales ventajas es la escalabilidad. Al utilizar la nube, es posible aumentar o disminuir la cantidad de recursos de forma rápida y sencilla, sin necesidad de adquirir o instalar hardware adicional. Esto puede ser muy útil en situaciones en las que se espera un aumento temporal en el tráfico o en la carga de trabajo.`,
            text2: 'Otra ventaja del desarrollo en nube es la disponibilidad. Al utilizar servidores en la nube, es posible acceder a los recursos de forma remota, lo que permite a los desarrolladores trabajar desde cualquier lugar con conexión a internet. Esto puede mejorar la eficiencia y flexibilidad del equipo de desarrollo.',
            text3: `Además, el desarrollo en nube también ofrece un alto nivel de seguridad. Los proveedores de nube suelen contar con equipos de seguridad altamente cualificados y con medidas de seguridad avanzadas para proteger los datos y los sistemas de sus clientes. Esto puede ser una ventaja importante para las empresas que necesitan proteger su información confidencial y cumplir con normativas y leyes en materia de seguridad. Por otro lado, el desarrollo en nube también puede resultar más económico que el uso de servidores físicos. Al utilizar la nube, las empresas solo pagan por los recursos que utilizan, lo que puede resultar más barato que comprar y mantener servidores físicos`
        },
        {
            img: "img/news/desarrollo-seguro-software.jpg",
            tag: "Desarrollo seguro",
            date: "Noviembre 8, 2022",
            title: "La seguridad informática: un componente esencial en el desarrollo de software",
            text1: `La seguridad informática es esencial en el desarrollo de software ya que garantiza la protección de la información y los sistemas de una empresa o organización contra posibles ataques o violaciones de seguridad. Esto es importante ya que un ataque cibernético o una violación de seguridad pueden tener un impacto negativo en la reputación de la empresa y en sus operaciones diarias.`,
            text2: `Además, la seguridad informática también es importante para cumplir con ciertas normativas y leyes que exigen un nivel determinado de seguridad en el manejo de la información. Incumplir con estas normativas puede tener consecuencias graves para la empresa, como sanciones económicas o incluso cierres temporales. Por otro lado, la seguridad informática también es importante para proteger la información confidencial de los usuarios del software. Esto incluye datos personales, como nombres, direcciones, números de teléfono y correos electrónicos, así como información financiera, como números de tarjetas de crédito o cuentas bancarias. Proteger esta información es fundamental para mantener la confianza y la satisfacción de los usuarios del software.`,
            text3: `En resumen, la seguridad informática es fundamental en el desarrollo de software ya que ayuda a proteger la información y los sistemas de una empresa, a cumplir con normativas y leyes, y a mantener la confianza y la satisfacción de los usuarios del software. Tener un alto nivel de seguridad informática es esencial para garantizar el correcto funcionamiento y el éxito de cualquier proyecto de desarrollo de software.`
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
                                        <div className="list_inner">
                                            <div className="image" onClick={toggleModalFour}>
                                                <img src="img/thumbs/4-3.jpg" alt="Desarrollo de software" />
                                                <div className="main" data-img-url={item.img}></div>
                                                <a className="cavani_tm_full_link" href="#" onClick={() => setModalContent(item)}></a>
                                            </div>
                                            <div className="details">
                                                <div className="metabox">
                                                    <div className="info">
                                                        <h3 className="category">{item.tag}</h3>
                                                        <span className="date">{item.date}</span>
                                                    </div>
                                                    <div className="title" onClick={toggleModalFour}>
                                                        <h1><a href="#">{item.title}</a></h1>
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