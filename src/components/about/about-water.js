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
                                    <p><strong>Koscrypt S.A.S.</strong> nace como una compañía tecnologica enfocada a generar soluciones de tecnología de calidad con amplio valor agregado, pensando en el crecimiento y seguridad de las personas y compañías.</p>
                                </div>
                                <div className="right">
                                    <ul>
                                        <li><span className="first">Mision:</span><span className="second">Ofrecer soluciones tecnologicas de calidad implementando las últimas tecnologías, contribuyendo con la transformación digital e innovación de la sociedad y empresas.</span></li>
                                        <li><span className="first">Vision:</span><span className="second">Nos proyectamos, como una importante compañía, valorada y reconocida en el mercado, por su calidad en el recurso humano, potencial innovador y casos de éxito en el ámbito de la transformación digital.</span></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="services">
                            <div className="wrapper">
                                <div className="service_list">
                                    <div className="cavani_tm_title">
                                        <span>Consultorias</span>
                                    </div>
                                    <div className="list">
                                        <ul>
                                            <li>Continuidad de negocio</li>
                                            <li>Auditorias externas e internas</li>
                                            <li>Analisis de vulnerabilidades</li>
                                            <li>Planes de formacion en seguridad</li>
                                            <li>Alineacion marco trabajo COBIT</li>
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
                                <span>Socios estrategicos</span>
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
                                <span>Tecnologias</span>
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
