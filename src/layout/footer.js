import React from 'react'

export default function Footer() {
    return (
        <div>
            <footer>
                {/* <!-- FOOTER --> */}
                <div className="cavani_tm_footer">
                    <div className="copyright">
                        <p>Copyright &copy; {new Date().getFullYear()} Koscrypt S.A.S.</p>
                    </div>
                    <div className="social">
                        <ul>
                            <li><a href="#" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/facebook.svg" alt="facebook" /></a></li>
                            <li><a href="#" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/twitter.svg" alt="twitter" /></a></li>
                            <li><a href="#" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/instagram.svg" alt="instagram" /></a></li>
                            <li><a href="https://github.com/koscrypt" target="_blank" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/github.svg" alt="github" /></a></li>
                            <li><a href="https://www.linkedin.com/company/koscrypt/" target="_blank" rel="noreferrer nofollow"><img className="svg" src="img/svg/social/linkedin.svg" alt="linkedin" /></a></li>
                        </ul>
                    </div>
                </div>
                {/* <!-- /FOOTER --> */}
            </footer>
        </div>
    )
}
