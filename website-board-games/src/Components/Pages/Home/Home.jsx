import React from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import Banner from './Banner';
import Category from './Category';
import Marketing from './Marketing';
import Games from './Games';


const Home = () => {

  return (
    <div>

      <Banner/>
      <Category/>
      <Marketing/>

      
      

      <Games/>
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Почему выбирают нас</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Актуальный ассортимент",
              description: "Лучшие из лучших собрались на нашем сайте",
              icon: "🎲"
            },
            {
              title: "Быстрая доставка",
              description: "Доставим ваш заказ в течение 1-3 дней",
              icon: "🚚"
            },
            {
              title: "Экспертные консультации",
              description: "Поможем выбрать идеальную игру для вашей компании",
              icon: "👨‍💼"
            }
          ].map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
     
    </div>
  );
};

export default Home;