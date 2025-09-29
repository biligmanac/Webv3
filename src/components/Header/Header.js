import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        {}
        <div className="header__logo">
          <img src="/images/logo.png" alt="Logo" />
        </div>

        <nav className="header__nav">
          <ul className="header__menu">
            <li>
              <a href="#about">Шарпей</a>
            </li>
            <li>
              <a href="#about">Сиба-ину</a>
            </li>
            <li>
              <a href="#about">Корги</a>
            </li>
            <li>
              <a href="#about">Померанский шпиц</a>
            </li>
            {}
            <li className="header__number">
              <p>+7 (926) 232-43-07</p>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;