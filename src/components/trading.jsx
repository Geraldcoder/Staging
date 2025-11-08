import React from 'react'
import img1 from '../assets/tradeview-1.png'
import img2 from '../assets/tradeview-2.png'
import img3 from '../assets/icon1.svg'
import img4 from '../assets/icon2.svg'
import img5 from '../assets/icon3.svg'
import img6 from '../assets/icon4.svg'
import img7 from '../assets/icon5.svg'
import img8 from '../assets/icon6.svg'
import img9 from '../assets/icon7.svg'
import img10 from '../assets/icon8.svg'

const trading = () => {
  return (
    <section>
      <h1 className='p-6 text-center text-3xl text-[#7014C1] my-8 font-bold'>
        Our Powerfull Dashboard Enable over 234.000 Analytics Everyday
      </h1>

      <div className='lg:flex w-full gap-6 px-4'>
        <div className='lg:w-[497px] background rounded-2xl overflow-hidden mb-8  border-[#f0f0f0] border-4'>
          <h3 className='p-4 text-3xl text-[#484848] font-bold'>
            Portfolio Management
          </h3>
          <p className='px-4 text-[#484848]'>
            Easily tweak your business journey with your Dexbubble dashboard!
          </p>

          <div className='p-6 space-y-4'>
            <div className='overflow-hidden'>
              <div className='flex animate-scroll-left w-30 sm:w-full'>
                {[img6, img7, img8, img9, img3, img4, img5, img10].map(
                  (img, i) => (
                    <img key={i} src={img} alt='' className='mx-2 rounded-lg' />
                  )
                )}
                {[img6, img7, img8, img9, img3, img4, img5, img10].map(
                  (img, i) => (
                    <img
                      key={`dup-${i}`}
                      src={img}
                      alt=''
                      className='mx-2 rounded-lg'
                    />
                  )
                )}
              </div>
            </div>

            <div className='overflow-hidden'>
              <div className='flex animate-scroll-right w-30 sm:w-full'>
                {[img10, img9, img8, img7, img6, img5, img4, img3].map(
                  (img, i) => (
                    <img key={i} src={img} alt='' className='mx-2 rounded-lg' />
                  )
                )}
                {[img10, img9, img8, img7, img6, img5, img4, img3].map(
                  (img, i) => (
                    <img
                      key={`dup-${i}`}
                      src={img}
                      alt=''
                      className='mx-2 rounded-lg'
                    />
                  )
                )}
              </div>
            </div>

            <div className='overflow-hidden'>
              <div className='flex animate-scroll-left w-30 sm:w-full'>
                {[img3, img4, img5, img6, img7, img8, img9, img10].map(
                  (img, i) => (
                    <img key={i} src={img} alt='' className='mx-2 rounded-lg' />
                  )
                )}
                {[img3, img4, img5, img6, img7, img8, img9, img10].map(
                  (img, i) => (
                    <img
                      key={`dup-${i}`}
                      src={img}
                      alt=''
                      className='mx-2 rounded-lg'
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
        <div className='background rounded-2xl flex flex-col items-center h-fit mb-8  border-[#f0f0f0] border-4'>
          <h3 className='self-start p-4 text-3xl text-[#484848] font-bold'>
            Advanced Charting Tools
          </h3>
          <p className='px-4 text-[#484848]'>
            At Dexbubble, we ensure fast, reliable payouts with robust model and
            verified proof on blockchain and social media.
          </p>
          <div className='relative max-w-[674px]'>
            <img
              src={img1}
              alt=''
              className='p-4 object-cover w-full rounded-4xl'
            />
            <img src={img2} alt='' className='absolute top-0 right-0 w-55' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default trading
