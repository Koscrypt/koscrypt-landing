import React, { useState } from 'react'
import Modal from 'react-modal';
import news from '../../content/news';

export default function NewsDefault({ ActiveIndex }) {
    const [isOpen, setIsOpen] = useState(false);
    const [modalContent, setModalContent] = useState({});

    function openArticle(item) {
        setModalContent(item);
        setIsOpen(true);
    }

    return (
        <>
            <section
                className={ActiveIndex === 3 ? "cavani_tm_section active animated bounceIn" : "cavani_tm_section hidden animated"}
                id="noticias"
                aria-labelledby="noticias-titulo"
            >
                <div className="section_inner">
                    <div className="cavani_tm_news">
                        <div className="cavani_tm_title">
                            <h2 id="noticias-titulo"><span>Últimas noticias</span></h2>
                        </div>
                        <div className="news_list">
                            <ul>
                                {news.map((item) => (
                                    <li key={item.id}>
                                        <article className="list_inner" id={item.id} onClick={() => openArticle(item)}>
                                            <div className="image">
                                                <img src="img/thumbs/4-3.jpg" alt="" />
                                                <div className="main" style={{ backgroundImage: `url(${item.img})` }}></div>
                                            </div>
                                            <div className="details">
                                                <div className="metabox">
                                                    <div className="info">
                                                        <p className="category">{item.tag}</p>
                                                        <time className="date" dateTime={item.isoDate}>{item.date}</time>
                                                    </div>
                                                    <h3 className="title">
                                                        <button
                                                            type="button"
                                                            className="news_title_button"
                                                            onClick={(e) => { e.stopPropagation(); openArticle(item); }}
                                                        >
                                                            {item.title}
                                                        </button>
                                                    </h3>
                                                </div>
                                            </div>
                                            {/* Full article stays in the HTML for search engines */}
                                            <div className="news_hidden_details">
                                                <p>{item.text1}</p>
                                                <p>{item.text2}</p>
                                                <p>{item.text3}</p>
                                            </div>
                                        </article>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Modal
                isOpen={isOpen}
                onRequestClose={() => setIsOpen(false)}
                contentLabel={modalContent.title || "Artículo"}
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
                            <article className="news_popup_informations">
                                <div className="image">
                                    <img src="img/thumbs/4-2.jpg" alt="" />
                                    <div className="main" style={{ backgroundImage: `url(${modalContent.img})` }} />
                                </div>
                                <div className="details">
                                    <p className="modal_tag">{modalContent.tag}</p>
                                    <h2>{modalContent.title}</h2>
                                    <time dateTime={modalContent.isoDate}>{modalContent.date}</time>
                                </div>
                                <div className="text"><p>{modalContent.text1}</p></div>
                                <div className="text"><p>{modalContent.text2}</p></div>
                                <div className="text"><p>{modalContent.text3}</p></div>
                            </article>
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    )
}
