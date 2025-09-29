import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about">
      <div className="about__container">
        <h2 className="about__title">О ПИТОМНИКЕ</h2>
        
        {/* Layout контейнер */}
        <div className="about__layout">
          
          {/* Элемент 1: Картинка (350x260) */}
          <div className="about__item about__image--1">
            <img src="/images/about.png" alt="О питомнике 1" />
          </div>
          
          {/* Элемент 2: Текст на плашке (580x260) */}
          <div className="about__item about__card--1">
            <p className="about__text">
              Мы занимаемся разведением собак с 1994 года.<br />
              обеспечивая высокий уровень качества и заботы на протяжении многих лет
            </p>
          </div>
          
          {/* Элемент 3: Картинка на всю высоту (370x428) */}
          <div className="about__item about__image--large">
            <img src="/images/about1.png" alt="О питомнике 2" />
          </div>
          
          {}
          <div className="about__item about__card--2">
            <p className="about__text">
              Предоставляем онлайн поддержку и консультации, помогая вам во всех аспектах ухода и воспитания вашего любимца.
            </p>
          </div>
          
          {}
          <div className="about__item about__image--2">
            <img src="/images/about2.png" alt="О питомнике 3" />
          </div>
          
          {}
          <div className="about__item about__card--3">
            <p className="about__text">
              У нас более 200 собак,<br />
              завоевавших титулы чемпионов в разных странах мира
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;