import React from 'react'

const footer = () => {
  return (
    <section className='h-fit z-0 mx-auto p-16 bg-[#7014C1]'>
      <div className=''>
        <div className='footer-grid'>
          <div className='flex flex-col'>
            <h1 className='text-[1.1rem] font-normal text-[#FFB200] uppercase pb-8'>
              Company
            </h1>
            <a href='/' className='text-white pb-2'>
              Home
            </a>
            <a href='/features' className='text-white pb-2'>
              Features
            </a>
            <a href='/about' className='text-white pb-2'>
              About
            </a>
            <a href='/pricing' className='text-white pb-2'>
              Pricing
            </a>
            <a href='/contact' className='text-white pb-2'>
              Contact
            </a>
          </div>
          <div className='flex flex-col'>
            <h1 className='text-[1.1rem] font-normal text-[#FFB200] uppercase pb-8'>
              Legal
            </h1>
            <a href='#hero' className='text-white pb-2'>
              Privacy Policy
            </a>
            <a href='#about' className='text-white pb-2'>
              Licensing
            </a>
            <a href='#presentation' className='text-white pb-2'>
              Terms & Conditions
            </a>
          </div>
          <div className='flex flex-col'>
            <h1 className='text-[1.1rem] font-normal text-[#FFB200] uppercase pb-8'>
              Help Center
            </h1>
            <a href='#hero' className='text-white pb-2'>
              Blog
            </a>
            <a href='#about' className='text-white pb-2'>
              Community
            </a>
          </div>
          <div className='flex flex-col'>
            <h1 className='text-[1.1rem] font-normal text-[#FFB200] uppercase pb-8'>
              Download
            </h1>

            <div className='w-[16rem]'>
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
        <h1 className='font-bold text-white pt-6'>
          DexBubble © 2025. All Rights Reserved
        </h1>
      </div>
    </section>
  )
}

export default footer
footer
