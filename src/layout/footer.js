import Link from 'next/link'
import React from 'react'
import site from '../content/site'

export default function Footer() {
    return (
        <div>
            <footer>
                <div className="cavani_tm_footer">
                    <div className="copyright">
                        <p>Copyright &copy; {new Date().getFullYear()} {site.legalName} · <Link href="/neoscanner/">neoScanner</Link></p>
                    </div>
                    <div className="social">
                        <ul>
                            <li><a href={site.sameAs[0]} target="_blank" rel="noopener noreferrer" aria-label="GitHub de Koscrypt (se abre en una pestaña nueva)"><img className="svg" src="img/svg/social/github.svg" alt="" /></a></li>
                            <li><a href={site.sameAs[1]} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Koscrypt (se abre en una pestaña nueva)"><img className="svg" src="img/svg/social/linkedin.svg" alt="" /></a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    )
}
