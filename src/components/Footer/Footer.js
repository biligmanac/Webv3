import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          {/* Левая часть - логотип и контакты */}
          <div className="footer__left">
            {/* Логотип */}
            <div className="footer__logo">
              <img 
                src="/images/logo_footer.png" 
                alt="Логотип Чёрный Чиж" 
                className="footer__logo-img"
              />
            </div>

            {/* Контакты и соцсети */}
            <div className="footer__contacts">
              <h3 className="footer__title">КОНТАКТЫ</h3>
              
              <div className="footer__contact-item">
                {}
                <img 
                  src="/images/email_icon_footer.png" 
                  alt="Email" 
                  className="footer__contact-icon"
                />
                <span className="footer__contact-text">info@sharpei.club</span>
              </div>
              
              <div className="footer__contact-item">
                {}
                <img 
                  src="/images/phone_icon_footer.png" 
                  alt="Phone" 
                  className="footer__contact-icon"
                />
                <span className="footer__contact-text">+7 (926) 232-43-07</span>
              </div>
              
              <div className="footer__socials">
                <a href="#" className="footer__social-link">
                  <img src="/images/social link.png" alt="Instagram" className="footer__social-icon" />
                </a>
                <a href="#" className="footer__social-link">
                  <img src="/images/social link-1.png" alt="Telegram" className="footer__social-icon" />
                </a>
                <a href="#" className="footer__social-link">
                  <img src="/images/social link-2.png" alt="WhatsApp" className="footer__social-icon" />
                </a>
                <a href="#" className="footer__social-link">
                  <img src="/images/social link-3.png" alt="Viber" className="footer__social-icon" />
                </a>
              </div>

              <div className="footer__legal-links">
                <a href="#" className="footer__legal-link">Договор оферты</a>
                <a href="#" className="footer__legal-link">Политика конфиденциальности</a>
              </div>
            </div>
          </div>

          {/* Правая часть - навигационные колонки */}
          <div className="footer__navigation">
            {/* О нас */}
            <div className="footer__nav-column">
              <h4 className="footer__nav-title">О НАС</h4>
              <nav className="footer__nav">
                <a href="#" className="footer__link">Питомник</a>
                <a href="#" className="footer__link">Наша команда</a>
                <a href="#" className="footer__link">Выставки</a>
                <a href="#" className="footer__link">Новости</a>
              </nav>
            </div>

            {/* Шарпей */}
            <div className="footer__nav-column">
              <h4 className="footer__nav-title">ШАРПЕЙ</h4>
              <nav className="footer__nav">
                <a href="#" className="footer__link">Щенки</a>
                <a href="#" className="footer__link">Кобели</a>
                <a href="#" className="footer__link">Суки</a>
                <a href="#" className="footer__link">О породе</a>
                <a href="#" className="footer__link">Наша память</a>
              </nav>
            </div>

            {/* Сиба-ину */}
            <div className="footer__nav-column">
              <h4 className="footer__nav-title">СИБА-ИНУ</h4>
              <nav className="footer__nav">
                <a href="#" className="footer__link">Щенки</a>
                <a href="#" className="footer__link">Кобели</a>
                <a href="#" className="footer__link">Суки</a>
                <a href="#" className="footer__link">О породе</a>
                <a href="#" className="footer__link">Наша память</a>
              </nav>
            </div>

            {/* Корги */}
            <div className="footer__nav-column">
              <h4 className="footer__nav-title">КОРГИ</h4>
              <nav className="footer__nav">
                <a href="#" className="footer__link">Щенки</a>
                <a href="#" className="footer__link">Кобели</a>
                <a href="#" className="footer__link">Суки</a>
                <a href="#" className="footer__link">О породе</a>
                <a href="#" className="footer__link">Наша память</a>
              </nav>
            </div>

            {/* Померанский шпиц */}
            <div className="footer__nav-column">
              <h4 className="footer__nav-title">ПОМЕРАНСКИЙ ШПИЦ</h4>
              <nav className="footer__nav">
                <a href="#" className="footer__link">Щенки</a>
                <a href="#" className="footer__link">Кобели</a>
                <a href="#" className="footer__link">Суки</a>
                <a href="#" className="footer__link">О породе</a>
                <a href="#" className="footer__link">Наша память</a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;