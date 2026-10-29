import React, { useState, useEffect } from 'react'
import { customCursor } from '../../plugin/plugin';

import site from "../../content/site";

const WHATSAPP_NUMBER = site.whatsappNumber;

export default function ContactDefault({ ActiveIndex }) {
    const [trigger, setTrigger] = useState(false);
    useEffect(() => {
        customCursor();
    });

    const [form, setForm] = useState({ Mail: "", Name: "", Message: "" });
    const [active, setActive] = useState(null);
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);

    const onChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const { Mail, Name, Message } = form;

    const onSubmit = (e) => {
        e.preventDefault();
        if (Name && Message) {
            const text = [
                "Hola, quiero solicitar el diagnóstico de seguridad gratuito.",
                `Nombre: ${Name}`,
                Mail && `Correo: ${Mail}`,
                `Mensaje: ${Message}`,
            ].filter(Boolean).join("\n");
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
            setSuccess(true);
        } else {
            setError(true);
            setTimeout(() => {
                setError(false);
            }, 2000);
        }
    };

    return (
        <div>
            <section className={ActiveIndex === 4 ? "cavani_tm_section active animated bounceIn" : "cavani_tm_section hidden animated"} id="contacto" aria-labelledby="contacto-titulo">
                <div className="section_inner">
                    <div className="cavani_tm_contact">
                        <div className="cavani_tm_title">
                            <h2 id="contacto-titulo"><span>Contáctanos</span></h2>
                        </div>
                        <div className="free_assessment">
                            <h3>Solicita tu diagnóstico de seguridad gratuito</h3>
                            <p>Un especialista certificado revisa contigo, sin costo y sin compromiso, el estado de seguridad de tu empresa. Te decimos cuáles son tus riesgos más urgentes y por dónde empezar a corregirlos.</p>
                        </div>
                        <div className="short_info">
                            <ul>
                                <li>
                                    <div className="list_inner">
                                        <i className="icon-location" aria-hidden="true"></i>
                                        <address>Bogotá, Colombia</address>
                                    </div>
                                </li>
                                <li>
                                    <div className="list_inner">
                                        <i className="icon-mail-3" aria-hidden="true"></i>
                                        <span><a href={`mailto:${site.email}`}>{site.email}</a></span>
                                    </div>
                                </li>
                                <li>
                                    <div className="list_inner">
                                        <i className="icon-mobile" aria-hidden="true"></i>
                                        <span><a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero solicitar el diagnóstico de seguridad gratuito")}`} target="_blank" rel="noopener noreferrer" aria-label={`Escribir por WhatsApp al ${site.phoneDisplay} (se abre en una pestaña nueva)`}>{site.phoneDisplay}</a></span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="form">
                            <div className="left">
                                <div className="fields">
                                    {/* Contact Form */}
                                    <form className="contact_form" onSubmit={(e) => onSubmit(e)}>
                                        <div
                                            className="returnmessage"
                                            role="status"
                                            data-success="Abrimos WhatsApp con tu mensaje listo."
                                            style={{ display: success ? "block" : "none" }}
                                        >
                                            <span className="contact_success">
                                                Abrimos WhatsApp con tu mensaje listo. Solo tienes que enviarlo.
                                            </span>
                                        </div>
                                        <div
                                            className="empty_notice"
                                            role="alert"
                                            style={{ display: error ? "block" : "none" }}
                                        >
                                            <span>Escribe tu nombre y tu mensaje para continuar.</span>
                                        </div>
                                        {/* */}

                                        <div className="fields">
                                            <ul>
                                                <li
                                                    className={`input_wrapper ${active === "name" || Name ? "active" : ""
                                                        }`}
                                                >
                                                    <label className="sr-only" htmlFor="name">Nombre</label>
                                                    <input
                                                        onFocus={() => setActive("name")}
                                                        onBlur={() => setActive(null)}
                                                        onChange={(e) => onChange(e)}
                                                        value={Name}
                                                        name="Name"
                                                        id="name"
                                                        type="text"
                                                        autoComplete="name"
                                                        aria-required="true"
                                                        placeholder="Nombre"
                                                    />
                                                </li>
                                                <li
                                                    className={`input_wrapper ${active === "email" || Mail ? "active" : ""
                                                        }`}
                                                >
                                                    <label className="sr-only" htmlFor="email">Correo electrónico (opcional)</label>
                                                    <input
                                                        onFocus={() => setActive("email")}
                                                        onBlur={() => setActive(null)}
                                                        onChange={(e) => onChange(e)}
                                                        value={Mail}
                                                        name="Mail"
                                                        id="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        placeholder="Correo (opcional)"
                                                    />
                                                </li>
                                                <li
                                                    className={`last ${active === "message" || Message ? "active" : ""
                                                        }`}
                                                >
                                                    <label className="sr-only" htmlFor="message">Mensaje</label>
                                                    <textarea
                                                        aria-required="true"
                                                        onFocus={() => setActive("message")}
                                                        onBlur={() => setActive(null)}
                                                        name="Message"
                                                        onChange={(e) => onChange(e)}
                                                        value={Message}
                                                        id="message"
                                                        placeholder="Cuéntanos sobre tu empresa y qué te preocupa"
                                                    />
                                                </li>
                                            </ul>
                                            <div className="cavani_tm_button">
                                                <input
                                                    className='a'
                                                    type="submit"
                                                    id="send_message"
                                                    value="Enviar por WhatsApp"
                                                />
                                            </div>
                                        </div>
                                    </form>
                                    {/* /Contact Form */}
                                </div>
                            </div>
                            <div className="right">
                                <div className="map_wrap">
                                    <div className="map" id="ieatmaps">
                                        <iframe
                                            height={375}
                                            style={{ width: "100%" }}
                                            id="gmap_canvas"
                                            title="Mapa de Bogotá, Colombia"
                                            loading="lazy"
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254508.5164107565!2d-74.2478938043006!3d4.648283717342738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9bfd2da6cb29%3A0x239d635520a33914!2zQm9nb3TDoSwgQm9nb3Rh!5e0!3m2!1sen!2sco!4v1664584671893!5m2!1sen!2sco&output=embed"
                                        />
                                        <br />
                                    </div>
                                </div>
                                {/* Get your API here https://www.embedgooglemap.net */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
