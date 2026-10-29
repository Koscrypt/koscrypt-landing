import React from 'react'
import Image from 'next/image'

export default function AboutDefault({ ActiveIndex }) {
    return (
        <div>
            {/* <!-- ABOUT --> */}
            <div className={ActiveIndex === 1 ? "cavani_tm_section active animated bounceIn" : "cavani_tm_section active hidden animated bounceOut"} id="about_">
                <div className="section_inner">
                    <div className="cavani_tm_about">
                        <div className="biography">
                            <div className="cavani_tm_title">
                                <span>Nosotros</span>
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
                                        <span>Consultorías</span>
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
                                        <span>Servicios</span>
                                    </div>
                                    <div className="list">
                                        <ul>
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
                                <span>Socios estratégicos</span>
                            </div>
                            <div className="list">
                                <ul>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/ResistanceLogo.png" alt="Certificado en ciberseguridad" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.resistance.com.co/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/unirlogo.webp" alt="Certificado en ciberseguridad" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.unir.net/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/NordVPN_Logo.png" alt="Certificado en ciberseguridad" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://nordvpn.com/es/special/?utm_medium=affiliate&utm_term&utm_content&utm_campaign=off15&utm_source=aff97245"></a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="partners">
                            <div className="cavani_tm_title">
                                <span>Certificaciones</span>
                            </div>
                            <div className="list">
                                <ul>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/CCisc.png" alt="Certificado en ciberseguridad" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.isc2.org/certified-in-cybersecurity"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/CEH.png" alt="Certificado hacking etico" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/#get-certified"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Scrum Fund.png" alt="Scrum desarrollador" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.scrumstudy.com/certification/scrum-developer-certification"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/22301.png" alt="Auditor lider" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.quality.org/training/%E2%80%8B%E2%80%8Bbcms-auditor-lead-auditor-course"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/27000.png" alt="Auditor 27000" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://colombia.bureauveritastraining.com/course-details.aspx?id=7KIA"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/togaf.png" alt="Implementador togaf" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://publications.opengroup.org/standards/togaf/c182?_ga=2.79329684.1839708253.1664590923-810203998.1664590923"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/googleengineer.png" alt="Ingeniero google nube" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://cloud.google.com/certification/cloud-engineer"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/cobitfoundation.png" alt="Implementador cobit" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.isaca.org/credentialing/cobit/cobit-foundation"></a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="partners">
                            <div className="cavani_tm_title">
                                <span>Tecnologías</span>
                            </div>
                            <div className="list">
                                <ul>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Metaexploit.png" alt="Metaexploir" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.metasploit.com/" ></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/react-native.png" alt="React native" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://reactnative.dev/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/next.png" alt="Next js" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://nextjs.org/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Postgress.png" alt="Posgressql" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.postgresql.org/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/Node.png" alt="Node js" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://nodejs.org/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/typescript.png" alt="Typescript" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.typescriptlang.org/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/angular.png" alt="Angular" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://angular.io/"></a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="list_inner">
                                            <img src="img/partners/mongodb.png" alt="Mongodb" />
                                            <a className="cavani_tm_full_link" target="_blank" rel="noreferrer" href="https://www.mongodb.com/"></a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- ABOUT --> */}
        </div>
    )
}
