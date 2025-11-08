import React from 'react'

const ad = () => {
  return (
    <section className='h-fit m-6 rounded-2xl bg-[#7014C1]'>
      <div className='flex flex-col items-center py-25 px-4 md:px-30'>
        <h1 className='text-white text-3xl sm:text-4xl font-bold text-center pb-4'>
          Maximize your profits and experience the power of crypto trading with
          Dexbubble
        </h1>
        <p className='text-center text-[#a2a2a2] pb-20'>
          Download App, track strategy statistics, launch bots,close orders and
          manage your positions anywhere.
        </p>

        <div className='sm:flex '>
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
    </section>
  )
}

export default ad
