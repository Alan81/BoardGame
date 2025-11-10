import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Components/Pages/Home/Home';
import Catalog from './Components/Pages/Catalog/Catalog';
import { ShoppingCartIcon, HomeIcon } from '@heroicons/react/24/outline';
import Navbar from './Components/Pages/Home/Navbar';
import Footer from './Components/Pages/Home/Footer';

function App() {
  return (
    <Router>
      <div className='bg-Ivory_Cream'>
       <Navbar/>

        {/* Основное содержимое */}
        <main className="flex-grow container mx-auto px-8 py-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            
          </Routes>
        </main>

        <Footer/>
      </div>
    </Router>
  );
}

export default App;