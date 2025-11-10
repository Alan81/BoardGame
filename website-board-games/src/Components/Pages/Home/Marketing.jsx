import React from 'react'
import DnD from '../../../assets/posters/D&D_01.jpg'
import DnD2 from '../../../assets/posters/D&D_02.jpg'
import { Link } from 'react-router-dom';

const Marketing = () => {
  return (
    <div id='mark' className='container my-16'>
      <div className='grid grid-cols-2 mx-6 gap-40'>
        <div className='grid grid-cols-2'>
            <img src={DnD} alt="" className='w-[220px] h-[320px] mt-14 '/>
            <img src={DnD2} alt="" className='w-[400px] h-[450px]'/>
        </div>
            
        <div className='pt-10 w-[500px]'>
            <h2 className='text-xl font-normal text-gray-500'>Присоединяйся к Игре и получите скидку в 
                <span className='bg-Cherry_Red text-white px-2 m-3 rounded-sm'>-20%</span></h2>
            <h1 className='text-3xl font-semibold pt-2'>
                <span className='text-Cherry_Red font-bold text-3xl'>PathFinder</span> - собери своего уникального героя и покори мир, где правила пишутся твоими решениями
            </h1>
            <p className='pt-5 text-xl text-gray-400 font-thin'>Предложение действует до 31 мая</p>
            <p className='pt-5 text-sm text-gray-300 font-serif'>Приобретите игру на нашем сайте до 31 мая и получите скидку 20% на весь ассортимент в разделе "Дополнительно"</p>

            <Link to='/Catalog' className='inline-block mt-8 px-5 py-2 bg-Cherry_Red text-white/85 font-normal
             rounded-md shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95'>
            <p className='text-2xl'>Отправиться</p>
            </Link>
        </div>
      </div>
    </div>
  )
}

export default Marketing
