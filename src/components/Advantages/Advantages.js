import React from 'react';
import './Advantages.css';

const Advantages = () => {
  const advantagesData = [
    {
      title: "ГАРАНТИЯ КАЧЕСТВА",
      description: "Мы следим за условиями содержания каждого питомца"
    },
    {
      title: "ВЫДАЮЩИЕСЯ РЕЗУЛЬТАТЫ",
      description: "Множество выставочных собак, ставших чемпионами разных стран."
    },
    {
      title: "ДОКУМЕНТЫ",
      description: "Полный пакет документов, включая родословную РКФ FCI"
    },
    {
      title: "МИРОВАЯ ДОСТАВКА",
      description: "Возможность приобретения в любой точке земного шара"
    }
  ];

  return (
    <section className="advantages">
      <h1 className="advantages__title">ПОЧЕМУ МЫ - ЛУЧШИЙ ВЫБОР</h1>
      
      <div className="advantages__content">
        <div className="advantages__cards-wrapper">
          <div className="advantages__container">
            {advantagesData.map((advantage, index) => (
              <div key={index} className="advantages__card">
                <h3 className="advantages__card-title">{advantage.title}</h3>
                <p className="advantages__card-description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="advantages__image">
          <img src="/images/advantages.png" alt="Почему мы - лучший выбор" />
        </div>
      </div>
    </section>
  );
};

export default Advantages;