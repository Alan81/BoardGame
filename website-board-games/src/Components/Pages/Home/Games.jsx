import React, {useRef, useState} from 'react'
import MGame01 from '../../../assets/posters/m-001.jpg'
import MGame02 from '../../../assets/posters/m-002.jpg'
import MGame03 from '../../../assets/posters/m-003.jpg'
import MGame04 from '../../../assets/posters/m-004.jpg'
import MGame05 from '../../../assets/posters/m-007.jpg'
import MGame06 from '../../../assets/posters/m-005.jpg'
import MGame07 from '../../../assets/posters/m-006.jpg'
import MGame08 from '../../../assets/posters/m-008.jpg'
import MGame09 from '../../../assets/posters/m-009.jpg'
import MGame10 from '../../../assets/posters/m-010.jpg'

import FGame01 from '../../../assets/posters/f-001.jpg'
import FGame02 from '../../../assets/posters/f-002.jpg'
import FGame03 from '../../../assets/posters/f-003.jpg'
import FGame04 from '../../../assets/posters/f-004.jpg'
import FGame05 from '../../../assets/posters/f-005.jpg'
import FGame06 from '../../../assets/posters/f-006.jpg'
import FGame07 from '../../../assets/posters/f-007.jpg'
import FGame08 from '../../../assets/posters/f-008.jpg'
import FGame09 from '../../../assets/posters/f-009.jpg'
import FGame10 from '../../../assets/posters/f-010.jpg'

import SGame01 from '../../../assets/posters/s-001.jpg'
import SGame02 from '../../../assets/posters/s-002.jpg'
import SGame03 from '../../../assets/posters/s-003.jpg'
import SGame04 from '../../../assets/posters/s-004.jpg'
import SGame05 from '../../../assets/posters/s-005.jpg'
import SGame06 from '../../../assets/posters/s-006.jpg'
import SGame07 from '../../../assets/posters/s-007.jpg'
import SGame08 from '../../../assets/posters/s-008.jpg'
import SGame09 from '../../../assets/posters/s-009.jpg'
import SGame10 from '../../../assets/posters/s-010.jpg'

import { FaArrowRight, FaChevronLeft, FaChevronRight, FaShoppingBag, FaRegStar, FaStar, FaExchangeAlt }  from "react-icons/fa";
import { Link } from 'react-router-dom';

const GameFamily = [
    {
        id: 1,
        img: MGame01,
        name: "Нарды",
        price: "1299.99",
        star: "★★★★★",
    },
     {
        id: 2,
        img: MGame02,
        name: "Шахматы",
        price: "999.99",
        star: "★★★★★",
    },
    {
        id: 3,
        img: MGame03,
        name: "Шашки",
        price: "655.99",
        star: "★★★★★",
    },
    {
        id: 4,
        img: MGame04,
        name: "Манчкин Делюкс",
        price: "899.99",
        star: "★★★★★",
    },
    {
        id: 5,
        img: MGame05,
        name: "Мистириум",
        price: "1399.99",
        star: "★★★★★",
    },
    {
        id: 6,
        img: MGame06,
        name: "Дженга",
        price: "799.99",
        star: "★★★★★",
    },
    {
        id: 7,
        img: MGame07,
        name: "Монополия Классическая",
        price: "1599.99",
        star: "★★★★★",
    },
    {
        id: 8,
        img: MGame08,
        name: "Свинтус",
        price: "899.99",
        star: "★★★★★",
    },
    {
        id: 9,
        img: MGame09,
        name: "Взрывные котята",
        price: "699.99",
        star: "★★★★★",
    },
    {
        id: 10,
        img: MGame10,
        name: "Эверделл",
        price: "1099.99",
        star: "★★★★★",
    },
]

const GameFriends = [
    {
        id: 1,
        img: FGame01,
        name: "Карты игральные",
        price: "359.99",
        star: "★★★★★",
    },
    {
        id: 2,
        img: FGame02,
        name: "Уно",
        price: "389.99",
        star: "★★★★★",
    },
    {
        id: 3,
        img: FGame03,
        name: "Мафия",
        price: "500.00",
        star: "★★★★★",
    },
    {
        id: 4,
        img: FGame04,
        name: "Монополия",
        price: "1699.99",
        star: "★★★★★",
    },
    {
        id: 5,
        img: FGame05,
        name: "Бункер",
        price: "2359.99",
        star: "★★★★★",
    },
    {
        id: 6,
        img: FGame06,
        name: "Бэнг!",
        price: "359.99",
        star: "★★★★★",
    },
    {
        id: 7,
        img: FGame07,
        name: "PathFinger",
        price: "1359.99",
        star: "★★★★★",
    },
    {
        id: 8,
        img: FGame08,
        name: "Война Кольца",
        price: "1359.99",
        star: "★★★★★",
    },
    {
        id: 9,
        img: FGame09,
        name: "Имаджинариум",
        price: "1359.99",
        star: "★★★★★",
    },
    {
        id: 10,
        img: FGame10,
        name: "Особняк Безумия",
        price: "2159.99",
        star: "★★★★★",
    },
]

const GameSomething = [
    {
        id: 1,
        img: SGame01,
        name: "Набор Зеленых Дайсов",
        price: "989.99",
        star: "★★★★★",
    },
    {
        id: 2,
        img: SGame02,
        name: "Набор Фиолетовых Дайсов",
        price: "1049.99",
        star: "★★★★★",
    },
    {
        id: 3,
        img: SGame03,
        name: "Набор Бирюзовых Дайсов",
        price: "1049.99",
        star: "★★★★★",
    },
    {
        id: 4,
        img: SGame04,
        name: "Набор Прозрачных Дайсов",
        price: "1049.99",
        star: "★★★★★",
    },
    {
        id: 5,
        img: SGame05,
        name: "Набор Красных Дайсов",
        price: "899.99",
        star: "★★★★★",
    },
    {
        id: 6,
        img: SGame06,
        name: 'Мешочек "Шабаш"',
        price: "299.99",
        star: "★★★★★",
    },
    {
        id: 7,
        img: SGame07,
        name: 'Мешочек "Лесная Чаща"',
        price: "299.99",
        star: "★★★★★",
    },
    {
        id: 8,
        img: SGame08,
        name: 'Мешочек "Звездное Небо"',
        price: "299.99",
        star: "★★★★★",
    },
    {
        id: 9,
        img: SGame09,
        name: "Протекторы для Карт",
        price: "59.99",
        star: "★★★★★",
    },
    {
        id: 10,
        img: SGame10,
        name: "Украшенные Протекторы для Карт",
        price: "99.99",
        star: "★★★★★",
    }
]

const Games = () => {
  const carouselRefs = {
    family: useRef(null),
    friends: useRef(null),
    something: useRef(null)
  };

  const [hoverStates, setHoverStates] = useState({
    family: false,
    friends: false,
    something: false
  });

  const scroll = (type, px) => {
    carouselRefs[type].current?.scrollBy({ 
      left: px, 
      behavior: 'smooth' 
    });
  };

  // Функция для расчета цены со скидкой
  const calculateDiscountPrice = (price) => {
    const numericPrice = parseFloat(price);
    return (numericPrice * 0.8).toFixed(2);
  };

  // Помечаем товары со скидкой
  const discountedItems = {
    family: [2, 7], // ID товаров со скидкой в GameFamily
    friends: [1, 2, 7], // ID товаров со скидкой в GameFriends
    something: [1, 5, 6] // ID товаров со скидкой в GameSomething
  };

  const renderCarousel = (type, items, title) => (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
        <Link 
          to="/Catalog" 
          className="flex items-center group text-lg hover:text-Cherry_Red transition-colors"
        >
          <span className="mr-2 group-hover:underline">Все игры</span>
          <FaArrowRight className="transition-transform group-hover:translate-x-1"/>
        </Link>
      </div>

      <div 
        className="relative"
        onMouseEnter={() => setHoverStates(prev => ({...prev, [type]: true}))}
        onMouseLeave={() => setHoverStates(prev => ({...prev, [type]: false}))}
      >
        {/* Карусель */}
        <div
          ref={carouselRefs[type]}
          className="flex overflow-x-hidden space-x-6 py-2 px-2"
        >
          {items.map((game) => {
            const hasDiscount = discountedItems[type].includes(game.id);
            const newPrice = hasDiscount ? calculateDiscountPrice(game.price) : game.price;
            
            return (
              <div 
                key={game.id}
                className="flex-shrink-0 w-64 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg h-full flex flex-col border border-gray-100">
                  <div className="relative pt-[140%] overflow-hidden">
                    <img 
                      src={game.img} 
                      alt={game.name}
                      className="absolute top-0 left-0 h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    
                    {hasDiscount && (
                      <span className="absolute top-3 right-3 bg-Cherry_Red text-white px-2 py-1 rounded-md text-xs font-bold">
                        -20%
                      </span>
                    )}
                    
                    <div className="absolute bottom-3 right-3 flex space-x-2">
                      <button className="bg-white/90 p-2 rounded-full hover:bg-Cherry_Red duration-300 shadow-md">
                        <FaShoppingBag className="text-gray-700 hover:text-white text-lg"/>
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-4 flex-grow flex flex-col">
                    <div className="text-center">
                      {hasDiscount ? (
                        <>
                          <del className="text-gray-500 mr-2">{game.price} ₽</del>
                          <span className="text-Cherry_Red font-bold text-lg">{newPrice} ₽</span>
                        </>
                      ) : (
                        <span className="text-Cherry_Red font-bold text-lg">{game.price} ₽</span>
                      )}
                    </div>
                    
                    <div className="mt-auto">
                      <p className="font-sans text-center text-lg mb-1">{game.name}</p>
                      <div className="flex justify-center items-center">
                        <div className="text-amber-400 text-center">{game.star}</div>
                        <span className="text-gray-400 text-sm ml-1">({game.star.length}.0)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Кнопки навигации (появляются при наведении) */}
        {hoverStates[type] && (
          <>
            <button 
              onClick={() => scroll(type, -300)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
            >
              <FaChevronLeft className="text-gray-700"/>
            </button>
            <button 
              onClick={() => scroll(type, 300)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
            >
              <FaChevronRight className="text-gray-700"/>
            </button>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="container px-4 py-8">
        <section id='family'>
            {renderCarousel('family', GameFamily, "Игры для всей семьи")}
        </section>
        <section id='friends'>
            {renderCarousel('friends', GameFriends, "Игры для компании")}
        </section>
        <section id='something'>
            {renderCarousel('something', GameSomething, "Дополнительно")}
        </section>
      
      
    </div>
  );
};

export default Games;