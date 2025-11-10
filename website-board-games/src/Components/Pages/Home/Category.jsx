import React from 'react'
import Family from '../../../assets/posters/banner_family.jpg'
import Friends from '../../../assets/posters/banner_friends.jpg'
import Something from '../../../assets/posters/banner_something.jpg'
import { Link } from 'react-router-dom';

const category = [
    {
        id: 1,
        img: Family,
        name: "Игры для семейного вечера",
        text: "Отправиться",
        link: "/Catalog",
    },
    {
        id: 2,
        img: Friends,
        name: "Игры для компании",
        text: "Отправиться",
        link: "/Catalog",
    },
    {
        id: 3,
        img: Something,
        name: "Дополнительно",
        text: "Отправиться",
        link: "/catalog"
    }
]

const Category = () => {
  return (
    <div className='container'>
        <div className='grid md:grid-cols-3 gap-6 mt-10 mb-5'>
            {category.map((cat) => (
            <div key={cat.id} className='relative hover:scale-105 group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300'>
                <div className='relative h-[450px]'> 
                    <img src={cat.img} alt={cat.name} className='w-full h-full object-cover brightness-50 transition duration-500'/>
                    
                    {/* Заголовок в верхнем левом углу */}
                    <div className='absolute top-7 left-6 text-white'>
                        <p className='text-3xl text-white/85 font-bold drop-shadow-lg'>{cat.name}</p>
                    </div>
                    
                    {/* Кнопка в нижнем левом углу */}
                    <div className='absolute bottom-6 left-6'>
                        <Link 
                            to={cat.link}
                            className='inline-block text-xl text-white/85 font-semibold hover:text-white hover:scale-105 duration-300 cursor-pointer'
                        >
                            {cat.text} →
                        </Link>
                    </div>
                </div>
            </div>
            ))}
        </div>
    </div>
  )
}

export default Category