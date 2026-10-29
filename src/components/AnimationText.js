import { Fragment, useEffect, useState } from "react";

const skills = ["Ciberseguridad guiada por IA", "Ciberseguridad orientada a IA", "Desarrollo seguro", "Auditorías de seguridad", "Análisis de vulnerabilidades", "Software a la medida", "Gestión de riesgos", "Desarrollo en la nube", "Continuidad de negocio"];

export const RotateTextAnimation = () => {
  const [text, setText] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setText(text < skills.length - 1 ? text + 1 : 0);
      console.log(skills.length - 1, text);
    }, 5000);
    return () => clearInterval(interval);
  });
  return (
    <Fragment>
      <span className="cd-headline rotate-1">
        <span className="cd-words-wrapper">
          {skills.map((skill, i) => (
            <b key={i} className={text === i ? "is-visible" : "is-hidden"}>
              {skill}
            </b>
          ))}
        </span>
      </span>
    </Fragment>
  );
};

export const ZoomTextAnimation = () => {
  const [text, setText] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setText(text < skills.length - 1 ? text + 1 : 0);
      console.log(skills.length - 1, text);
    }, 5000);
    return () => clearInterval(interval);
  });
  return (
    <Fragment>
      <span className="cd-headline zoom">
        <span className="cd-words-wrapper">
          {skills.map((skill, i) => (
            <b key={i} className={text === i ? "is-visible" : "is-hidden"}>
              {skill}
            </b>
          ))}
        </span>
      </span>
    </Fragment>
  );
};

export const LoadingTextAnimation = () => {
  const [text, setText] = useState(0);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setText(text < skills.length - 1 ? text + 1 : 0);
      setLoading(!loading);
    }, 5000);
    if (loading == false) {
      setTimeout(() => {
        setLoading(true);
      }, 100);
    }
    return () => clearInterval(interval);
  });
  return (
    <Fragment>
      <span className="cd-headline loading-bar">
        <span className={`cd-words-wrapper ${loading ? "is-loading" : ""}`}>
          {skills.map((skill, i) => (
            <b key={i} className={text === i ? "is-visible" : "is-hidden"}>
              {skill}
            </b>
          ))}
        </span>
      </span>
    </Fragment>
  );
};
