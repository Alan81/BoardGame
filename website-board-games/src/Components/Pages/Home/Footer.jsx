import React from 'react';
import { Link } from 'react-router-dom';
import { ImVk } from "react-icons/im";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 container">
      <div className="container mx-auto px-4">
        {/* Верхняя часть футера */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Блок разработчика */}
          <div>
            <h3 className="text-lg font-bold mb-4">Разработчик</h3>
            <p className="font-semibold mb-2">Alan81</p>
            <p className="text-gray-400">TheBoardRoom@gmail.com</p>
          </div>

          {/* Полезные ссылки */}
          <div>
            <h3 className="text-lg font-bold mb-4">Полезные ссылки</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Главная
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="text-gray-400 hover:text-white transition-colors">
                  Каталог
                </Link>
              </li>
            </ul>
          </div>

          {/* Информация */}
          <div>
            <h3 className="text-lg font-bold mb-4">Информация</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Телеграмм:
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  WhatsApp:
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  ВКонтакте:
                </a>
              </li>
            </ul>
          </div>

          {/* Форма подписки */}
          <div>
            <h3 className="text-lg font-bold mb-4">Электронная почта</h3>
            <p className="text-gray-400 mb-4">
              Введите электронную почту, чтобы одним из первых узнавать о новом на сайте
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Введите адрес электронной почты"
                required
                className="px-4 py-2 rounded text-gray-900 flex-grow"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
              >
                Отправить
              </button>
            </form>
          </div>
        </div>

        {/* Нижняя часть футера */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-800 pt-8">
          <p className="text-gray-400 mb-4 md:mb-0">&copy; 2025 Михаил Глухов</p>

          {/* Логотип */}
          <Link to="/" className="order-first md:order-none mb-4 md:mb-0">
            <h1 className='text-3xl font-serif'>The Board Room</h1>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
