import React from "react";
import "./Puppies.css";

const Puppies = () => {
  return (
    <section className="puppies">
      {}
      <div className="puppies__tabs">
        <button className="puppies__tab puppies__tab--active">ШАРПЕЙ</button>
        <button className="puppies__tab">СИБА-ИНУ</button>
        <button className="puppies__tab">КОРГИ</button>
        <button className="puppies__tab">ПОМЕРАНСКИЙ ШПИЦ</button>
      </div>

      {}
      <div className="puppies__layout">
        {}
        <h2 className="puppies__title">НАШИ ЩЕНКИ</h2>

        {}
        <div className="puppies__container">
          <div className="puppies__cards">
            
            {}
            <div className="puppies__card">
              <div className="puppies__card-image">
                <img src="/images/puppies1.png" alt="Черный Чиж Либерти То Дисайд" />
              </div>
              <div className="puppies__card-content">
                <h3 className="puppies__card-breed">ЧЕРНЫЙ ЧИЖ</h3>
                <p className="puppies__card-name">ЛИБЕРТИ ТО ДИСАЙД</p>
              </div>
            </div>

            {}
            <div className="puppies__card">
              <div className="puppies__card-image">
                <img src="/images/puppies2.png" alt="Черный Чиж Лаф Зид Дзяс" />
              </div>
              <div className="puppies__card-content">
                <h3 className="puppies__card-breed">ЧЕРНЫЙ ЧИЖ</h3>
                <p className="puppies__card-name">ЛАФ ЗИД ДЗЯС</p>
              </div>
            </div>

            {}
            <div className="puppies__card">
              <div className="puppies__card-image">
                <img src="/images/puppies3.png" alt="Черный Чиж Ластин Импреши" />
              </div>
              <div className="puppies__card-content">
                <h3 className="puppies__card-breed">ЧЕРНЫЙ ЧИЖ</h3>
                <p className="puppies__card-name">ЛАСТИН ИМПРЕШИ</p>
              </div>
            </div>

          </div>

          {}
          <button className="puppies__button">СМОТРЕТЬ ВСЕХ</button>
        </div>
      </div>
    </section>
  );
};

export default Puppies;