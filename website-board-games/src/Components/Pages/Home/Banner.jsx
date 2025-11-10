import React from 'react'
import Banners from '../../../assets/posters/banner-01.jpg'
import { Link } from 'react-router-dom';

const Banner = () => {

  const BannerBg = {
        // backgroundImage: `url(${Vector})`,
        backgroundImage: `linear-gradient(rgba(5, 12, 11, 0.7), rgba(5, 12, 11, 0.7)), url(${Banners})`,
        backgroundPosition: "center",
        backgroundRepeat: " no-repeat",
        backgroundSize: "cover",
        width: "100%",
        height: "400px",
    }

  return (
    <div className='container'>
      <div className='mt-5 rounded-md text-center'  style={BannerBg}>
        <h1 className='font-bold text-4xl text-white text-center pt-32 pb-5'>Откройте мир настольных игр</h1>
        <p className='text-white opacity-75 font-bold text-2xl mb-5'>Посмотреть все игры </p>
        <Link
          to="/Catalog"
           className="bg-white w-[200px] px-6 py-3 rounded-full font-medium hover:bg-Crimson_Derth hover:text-white flex items-center mx-auto hover:scale-105 duration-200">
            <p className='text-center text-2xl px-8'>Каталог</p>
          </Link>
      </div>
    </div>
  )
}

export default Banner
