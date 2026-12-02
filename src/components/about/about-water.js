import React from 'react'
import faq from '../../content/faq'

export default function AboutDefault({ ActiveIndex }) {
    return (
        <div>
            <section className={ActiveIndex === 1 ? "cavani_tm_section active animated bounceIn" : "cavani_tm_section active hidden animated bounceOut"} id="nosotros" aria-labelledby="nosotros-titulo">
                <div className="section_inner">
                    <div className="cavani_tm_about">
                        <div className="biography">
                            <div className="cavani_tm_title">
                                <h2 id="nosotros-titulo"><span>Nosotros</span></h2>
                            </div>
                            <div className="wrapper">
                                <div className="left">
                                    <p><strong>Koscrypt S.A.S.</strong> es una compañía colombiana de ciberseguridad y desarrollo de software. Los atacantes ya usan inteligencia artificial; nosotros también, para protegerte. Hacemos ciberseguridad orientada a IA y guiada por IA: aseguramos las herramientas de IA que tu empresa adopta y usamos la IA para encontrar y corregir riesgos más rápido. Y cada resultado lo valida un experto certificado, porque la IA acelera el trabajo, pero la responsabilidad es nuestra.</p>
                                </div>
                                <div className="right">
                                    <ul>
                                        <li><span className="first">Misión:</span><span className="second">Que las empresas crezcan con inteligencia artificial sin poner en riesgo su información, con ciberseguridad y software de calidad, orientados a la IA y guiados por IA.</span></li>
                                        <li><span className="first">Visión:</span><span className="second">Ser el aliado de confianza en ciberseguridad para la era de la inteligencia artificial, reconocido por la calidad de su equipo, su capacidad de innovación y los resultados de sus clientes.</span></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="services">
                            <div className="wrapper">
                                <div className="service_list">
                                    <div className="cavani_tm_title">
                                        <h3><span>Consultorías</span></h3>
                                    </div>
                                    <div className="list">
                                        <ul>
                                            <li>Continuidad de negocio</li>
                                            <li>Auditorías externas e internas</li>
                                            <li>Análisis de vulnerabilidades</li>
                                            <li>Planes de formación en seguridad</li>
                                            <li>Alineación con el marco de trabajo COBIT</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="service_list">
                                    <div className="cavani_tm_title">
                                        <h3><span>Servicios</span></h3>
                                    </div>
                                    <div className="list">
                                        <ul>
                                            <li>Automatizaciones con IA</li>
                                            <li>Desarrollo como servicio</li>
                                            <li>Software a la medida</li>
                                            <li>Desarrollo móvil</li>
                                            <li>Desarrollo web</li>
                                            <li>Gestión de riesgos</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="partners">
                            <div className="cavani_tm_title">
                                <h3><span>Socios estratégicos</span></h3>
                            </div>
                            <div className="list">
                                <ul>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/ResistanceLogo.png" alt="Resistance" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.resistance.com.co/" aria-label="Resistance (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/unirlogo.webp" alt="UNIR" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.unir.net/" aria-label="UNIR (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/NordVPN_Logo.png" alt="NordVPN" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://nordvpn.com/es/special/?utm_medium=affiliate&utm_term&utm_content&utm_campaign=off15&utm_source=aff97245" aria-label="NordVPN (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="partners">
                            <div className="cavani_tm_title">
                                <h3><span>Certificaciones</span></h3>
                            </div>
                            <div className="list">
                                <ul>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/CCisc.png" alt="ISC2 Certified in Cybersecurity" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.isc2.org/certified-in-cybersecurity" aria-label="ISC2 Certified in Cybersecurity (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/CEH.png" alt="Certified Ethical Hacker (CEH)" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/#get-certified" aria-label="Certified Ethical Hacker (CEH) (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Scrum Fund.png" alt="Scrum Developer" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.scrumstudy.com/certification/scrum-developer-certification" aria-label="Scrum Developer (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/22301.png" alt="Auditor líder ISO 22301" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.quality.org/training/%E2%80%8B%E2%80%8Bbcms-auditor-lead-auditor-course" aria-label="Auditor líder ISO 22301 (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/27000.png" alt="Auditor ISO/IEC 27001" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://colombia.bureauveritastraining.com/course-details.aspx?id=7KIA" aria-label="Auditor ISO/IEC 27001 (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/togaf.png" alt="TOGAF" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://publications.opengroup.org/standards/togaf/c182?_ga=2.79329684.1839708253.1664590923-810203998.1664590923" aria-label="TOGAF (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/googleengineer.png" alt="Google Cloud Engineer" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://cloud.google.com/certification/cloud-engineer" aria-label="Google Cloud Engineer (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/cobitfoundation.png" alt="COBIT Foundation" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.isaca.org/credentialing/cobit/cobit-foundation" aria-label="COBIT Foundation (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="partners">
                            <div className="cavani_tm_title">
                                <h3><span>Tecnologías</span></h3>
                            </div>
                            <div className="list">
                                <ul>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Metaexploit.png" alt="Metasploit" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.metasploit.com/" aria-label="Metasploit (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/react-native.png" alt="React Native" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://reactnative.dev/" aria-label="React Native (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/next.png" alt="Next.js" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://nextjs.org/" aria-label="Next.js (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Postgress.png" alt="PostgreSQL" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.postgresql.org/" aria-label="PostgreSQL (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Node.png" alt="Node.js" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://nodejs.org/" aria-label="Node.js (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/typescript.png" alt="TypeScript" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.typescriptlang.org/" aria-label="TypeScript (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/angular.png" alt="Angular" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://angular.io/" aria-label="Angular (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/mongodb.png" alt="MongoDB" loading="lazy" decoding="async" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noopener noreferrer" href="https://www.mongodb.com/" aria-label="MongoDB (se abre en una pestaña nueva)"></a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="faq">
                            <div className="cavani_tm_title">
                                <h3><span>Preguntas frecuentes</span></h3>
                            </div>
                            <div className="faq_list">
                                {faq.map((item) => (
                                    <details key={item.question}>
                                        <summary>{item.question}</summary>
                                        <p>{item.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
