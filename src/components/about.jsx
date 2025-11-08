import React from 'react'
import aboutImg from '../assets/about.png'
import { aboutItems, founderDets } from '../files'

const about = () => {
  return (
    <div className='flex flex-col items-center p-5 w-full bg-[#f0f0f0]'>
      <h1 className='text-3xl text-[#7014C1] my-8 font-bold'>
        About DexBubble
      </h1>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12'>
        {aboutItems.map((item) => {
          const { id, text } = item
          return (
            <div
              key={id}
              className='bg-white p-8 text-start rounded-2xl w-full'
            >
              <p className='text-[1.3rem] text-[#484848] '>{text}</p>
            </div>
          )
        })}
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        <div className=' flex flex-col items-center justify-center m-8'>
          <h1 className='text-3xl text-[#FFB200] py-2 font-bold'>
            Our Founder
          </h1>
          <p className='text-[#484848] py-4'>Amb. Jacob Onyobi</p>
          <div className='py-6'>
            <img src={aboutImg} className='w-80 rounded-[30rem]' alt='' />
          </div>
        </div>
        <div className=''>
          {founderDets.map((dets) => {
            const { id, text } = dets
            return (
              <div
                key={id}
                className='bg-white p-8 text-start rounded-2xl w-full my-4'
              >
                <p className='text-[1.3rem] text-[#484848] '>{text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default about
