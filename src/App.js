import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Product from './Pages/Product';
import ShopCategory from './Pages/ShopCategory';
import LoginSignUp from './Pages/LoginSignUp';

import Shop from './Pages/Shop';
import Cart from './Pages/Cart';
import Footer from './Components/Footer/Footer';
import men_bannar from './Components/Assets/banner_mens.png'
import women_bannar from './Components/Assets/banner_women.png'
import kid_bannar from './Components/Assets/banner_kids.png'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Routes>

          <Route path='/' element={<Shop/>} />

          <Route path='/mens' element={<ShopCategory bannar ={men_bannar} category="men" />} />
          <Route path='/womens' element={<ShopCategory bannar ={women_bannar} category="women" />} />
          <Route path='/kids' element={<ShopCategory bannar={kid_bannar} category="kid" />} />

          {/* FIXED product route */}
          <Route path='/product/:productID' element={<Product/>} />

          <Route path='/cart' element={<Cart/>} />

          <Route path='/login' element={<LoginSignUp/>} />

        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
