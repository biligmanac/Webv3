import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__container">
        {}
        <div className="hero__content">
          <h1 className="hero__title">
            СОБАКИ С ВЫСОКИМ ШОУ-ПОТЕНЦИАЛОМ,
            <br />И ПРЕДАННЫЕ ДОМАШНИЕ СПУТНИКИ
          </h1>

          <p className="hero__description">
            Питомцы Чёрный Чиж призваны стать звездами
            <br />
            как на выставочном ринге, так и в вашем сердце
          </p>

          <div className="hero__actions">
            {}
            <button className="hero__button hero__button--primary">
              ПОДОБРАТЬ СОБАКУ
            </button>
            <button className="hero__button hero__button--whatsapp">
              WHATSAPP
            </button>
          </div>
        </div>

        {}
        <div className="hero__image">
          <img src="/images/hero.png" alt="Породистая собака" />
        </div>
      </div>
    </section>
  );
};

export default Hero;