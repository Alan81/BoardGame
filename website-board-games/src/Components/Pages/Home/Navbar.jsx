import React from 'react'
import { Link } from 'react-router-dom';

const Menu = [
  {
    id: 1,
    name: "Главная",
    link: "/",
  },
  {
    id: 2,
    name: "Каталог",
    link: "/Catalog"
  }
];

const Navbar = () => {
 return (
    <div className='fixed w-full z-50 shadow-lg bg-white duration-300 transition-colors'>
        <div className='container py-3 sm:py-0'>
          <div className='flex justify-between items-center'>
            <div>
                <Link to="/" className='font-serif text-Crimson_Derth text-2xl sm:text-3xl hover:text-Cherry_Red hover:scale-105 flex gap-2 duration-200'> 
                  The Board Room 
                </Link>
              
            </div>

           
            <ul className='items-center gap-4 hidden sm:flex text-xl'>
            
              {Menu.map((menu) => (
                <li>
                  <Link to={menu.link} className='inline-block font-serif py-4 px-4 hover:scale-110 hover:text-Cherry_Red text-lg duration-200'>
                    {menu.name}
                  </Link>
                </li>
                
              ))}

              

            </ul>

            
          </div>
        </div>
    </div>
  )
}

export default Navbar
