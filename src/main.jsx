import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/style.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Header } from './Components/Common/Header'
import About from './Pages/About'
import Footer from './Components/Common/Footer'
import Services from './Pages/Services'
import Pricing from './Pages/Pricing'
import Contact from './Pages/Contact'
import Home from './Pages/Home'


createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/pricing' element={<Pricing />}/>
        <Route path='/contact' element={<Contact /> } />
      </Routes>
      <Footer />
    </BrowserRouter>
  </>,
)
