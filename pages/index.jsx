import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import navItems from "../src/layout/nav-items";
import ContactDefault from "../src/components/contact/contact-water";
import HomeDefault from "../src/components/home/home-water";
import Layout from "../src/layout/layout";
import Header from "../src/layout/header";
import LeftRightBar from "../src/layout/left-right-bar";
import Mobilemenu from "../src/layout/mobilemenu";
import Modalbox from "../src/layout/modalbox";
import TopBar from "../src/layout/top-bar";
import Service from "../src/components/service/service-water";
import News from "../src/components/news/news-water";
import AboutDefault from "../src/components/about/about-water";

const AuthorDefault = dynamic(
  () => import("../src/components/author/author-water"),
  {
    ssr: false,
  }
);

export default function Home() {
    const [ActiveIndex, setActiveIndex] = useState(0);
    const [navCount, setNavCount] = useState(0);
    const handleOnClick = (index) => {
      setActiveIndex(index);
      setNavCount((count) => count + 1);
      setToggled(false);
      const item = navItems.find((n) => n.index === index);
      if (item) window.history.replaceState(null, "", `#${item.id}`);
      // Move focus to the content so keyboard and screen reader users land on the new section
      document.getElementById("contenido")?.focus({ preventScroll: true });
    };

    // Open the section named in the URL hash (e.g. /#servicios)
    useEffect(() => {
      const openFromHash = () => {
        const item = navItems.find((n) => `#${n.id}` === window.location.hash);
        if (item) setActiveIndex(item.index);
      };
      const timer = setTimeout(openFromHash, 0);
      window.addEventListener("hashchange", openFromHash);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("hashchange", openFromHash);
      };
    }, []);

    const [isToggled, setToggled] = useState(false);
    const toggleTrueFalse = () => setToggled(!isToggled);

    return (
      <div>
        <Layout>
          <a className="skip_link" href="#contenido">Saltar al contenido</a>
          <Header handleOnClick={handleOnClick} ActiveIndex={ActiveIndex} />
          <LeftRightBar />
          <TopBar toggleTrueFalse={toggleTrueFalse} isToggled={isToggled} />
          <Mobilemenu
            toggleTrueFalse={toggleTrueFalse}
            isToggled={isToggled}
            handleOnClick={handleOnClick}
          />
          {/* <!-- MAINPART --> */}
          <div className="cavani_tm_mainpart">
            <AuthorDefault replay={navCount} />
            <main className="main_content" id="contenido" tabIndex={-1}>
              <HomeDefault
                ActiveIndex={ActiveIndex}
                handleOnClick={handleOnClick}
              />
              <AboutDefault ActiveIndex={ActiveIndex} />
              <Service ActiveIndex={ActiveIndex} />
              <News ActiveIndex={ActiveIndex} />
              <ContactDefault ActiveIndex={ActiveIndex} />
            </main>
          </div>
          {/* MAINPART */}
        </Layout>
      </div>
    );
}
