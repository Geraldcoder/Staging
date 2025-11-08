import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/navbar'
import Hero from './components/hero'
import Features from './components/features'
import Categories from './components/categories'
import Trading from './components/trading'
import Ad from './components/ad'
import Pricing from './components/pricing'
import Faq from './components/faq'
import About from './components/about'
import Contact from './components/contact'
import Footer from './components/footer'
import './App.css'

function App() {
  const location = useLocation()

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Hero />} />
        <Route
          path='/features'
          element={
            <>
              <Features />
              <Categories />
            </>
          }
        />
        <Route path='/trading' element={<Trading />} />
        <Route path='/pricing' element={<Pricing />} />
        <Route path='/about' element={<About />} />
        <Route
          path='/contact'
          element={
            <>
              <Contact />
              <Faq />
            </>
          }
        />
      </Routes>
      {location.pathname !== '/' && <Ad />}
      <Footer />
    </>
  )
}

export default App
