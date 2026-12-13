
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import Home from './pages/Home'
import User from './pages/User'
import Heart from './pages/Heart'
import Cart from './pages/Cart'


function App() {

  return (
    <>
    
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/user' element={<User/>}/>
      <Route path='/heart' element={<Heart/>}/>
      <Route path='/cart' element={<Cart/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    

    </>
  )
}

export default App
