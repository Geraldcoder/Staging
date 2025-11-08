import React from 'react'
import heroImg from '../assets/img1.png'

import Features from './features'
import Categories from './categories'
import Trading from './trading'
import Ad from './ad'
import Pricing from './pricing'
import Faq from './faq'

const hero = () => {
  return (
    <>
      <section
        className='lg:flex lg:flex-row-reverse items-center p-[5%] bg-[#f0f0f0] h-fit'
        id='home'
      >
        <div className='text-center '>
          <div className='flex flex-col items-center justify-center'>
            <h1 className='text-4xl md:text-5xl text-[#7014C1] font-bold pb-8'>
              Introducing DexBubble: Your Smart Trading Companion
            </h1>
            <p className='text-[1.2rem] pb-16 text-[#484848]'>
              DexBubble is a state-of-the-art trading bot meticulously crafted
              to cater to the needs of both novice and seasoned traders.
            </p>
            <div className='sm:flex'>
              <div className='flex items-center p-2 bg-black text-white rounded-2xl m-2'>
                <i class='fa-brands fa-apple text-5xl px-2'></i>
                <h3 className='px-2 font-semibold text-[1.2rem]'>
                  <span className='font-normal text-[.8rem]'>
                    Download the app on the
                  </span>
                  <br />
                  App Store
                </h3>
              </div>

              <div className='flex items-center p-2 bg-black text-white rounded-2xl m-2'>
                <i class='fa-brands  fa-google-play text-5xl px-2'></i>
                <h3 className='px-2 font-semibold text-[1.2rem]'>
                  <span className='font-normal text-[.8rem]'>
                    Download the app on the
                  </span>
                  <br />
                  Play Store
                </h3>
              </div>
            </div>
          </div>
        </div>
        <img src={heroImg} alt='' className='lg:w-[45%]' />
      </section>
      <Features />
      <Trading />
      <Categories />
      <Ad />
      <Pricing />
      <Faq />
    </>
  )
}

export default hero
