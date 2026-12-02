import React, { useState } from 'react'
import Modal from 'react-modal';
import { SVG_Custom1, SVG_Custom2, SVG_Custom3, SVG_Custom4, SVG_Custom6, SVG_Workflow } from '../../plugin/svg';
import services from '../../content/services';

const icons = {
    custom1: SVG_Custom1,
    custom2: SVG_Custom2,
    custom3: SVG_Custom3,
    custom4: SVG_Custom4,
    custom6: SVG_Custom6,
    workflow: SVG_Workflow,
};

export default function Service({ ActiveIndex }) {
    const [isOpen, setIsOpen] = useState(false);
    const [modalContent, setModalContent] = useState({});

    function openService(item) {
        setModalContent(item);
        setIsOpen(true);
    }

    return (
        <div>
            <section
                className={ActiveIndex === 7 ? "cavani_tm_section active animated bounceIn" : "cavani_tm_section hidden animated"}
                id="servicios"
                aria-labelledby="servicios-titulo"
            >
                <div className="section_inner">
                    <div className="cavani_tm_service">
                        <div className="cavani_tm_title">
                            <h2 id="servicios-titulo"><span>Servicios</span></h2>
                        </div>
                        <div className="service_list">
                            <ul>
                                {services.map((item) => {
                                    const Icon = icons[item.icon];
                                    return (
                                        <li key={item.title}>
                                            <div className="list_inner" onClick={() => openService(item)}>
                                                <Icon />
                                                <h3 className="title">{item.title}</h3>
                                                <p className="text">{item.text}</p>
                                                <button
                                                    type="button"
                                                    className="cavani_tm_full_link"
                                                    aria-label={`Ver detalles de ${item.title}`}
                                                    onClick={(e) => { e.stopPropagation(); openService(item); }}
                                                />
                                                {/* Full description stays in the HTML for search engines */}
                                                <div className="service_hidden_details">
                                                    <p>{item.text1}</p>
                                                    <p>{item.text2}</p>
                                                    {item.text3 && <p>{item.text3}</p>}
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Modal
                isOpen={isOpen}
                onRequestClose={() => setIsOpen(false)}
                contentLabel={modalContent.title || "Detalle del servicio"}
                className="mymodal"
                overlayClassName="myoverlay"
                closeTimeoutMS={300}
                openTimeoutMS={300}
            >
                <div
                    className="cavani_tm_modalbox opened"
                    onClick={(e) => { if (e.target === e.currentTarget) setIsOpen(false); }}
                >
                    <div className="box_inner">
                        <div className="close">
                            <button type="button" aria-label="Cerrar" onClick={() => setIsOpen(false)}>
                                <i className="icon-cancel" aria-hidden="true"></i>
                            </button>
                        </div>
                        <div className="description_wrap">
                            <div className="service_popup_informations">
                                <div className="image">
                                    <img src="img/thumbs/4-2.jpg" alt="" />
                                    <div className="main" style={{ backgroundImage: `url(${modalContent.img})` }} />
                                </div>
                                <div className="details">
                                    <h3>{modalContent.title}</h3>
                                </div>
                                <div className="descriptions">
                                    <p>{modalContent.text1}</p>
                                    <p>{modalContent.text2}</p>
                                    {modalContent.text3 && <p>{modalContent.text3}</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    )
}
