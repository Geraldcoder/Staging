import React, { useState } from 'react'
import { monthlyPlansMenu, yearlyPlansMenu } from '../files'
const pricing = () => {
  const [isLeft, setIsLeft] = useState(true)

  return (
    <section className='w-full flex flex-col items-center text-center h-fit bg-[#f0f0f0] py-25'>
      <h1 className='text-3xl font-bold pb-4'>Our pricing plan</h1>
      <p className='text-[#484848] pb-3'>
        Getting started is super easy pick a plan below to begin
      </p>
      <div
        onClick={() => setIsLeft(!isLeft)}
        className='relative w-48 h-12 bg-gray-200 rounded-full cursor-pointer flex items-center justify-between p-1 transition-all duration-300'
      >
        <div
          className={`absolute w-[50%] h-10 bg-[#7014C1] rounded-full transition-all duration-300 ${
            isLeft ? 'left-1' : 'left-[calc(50%+2px)]'
          }`}
        ></div>

        <span
          className={`w-1/2 text-center font-semibold z-10 transition-colors ${
            isLeft ? 'text-white' : 'text-gray-600'
          }`}
        >
          Monthly
        </span>
        <span
          className={`w-1/2 text-center font-semibold z-10 transition-colors ${
            !isLeft ? 'text-white' : 'text-gray-600'
          }`}
        >
          Yearly
        </span>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full p-8'>
        {isLeft
          ? monthlyPlansMenu.map((menu, index) => {
              const { id, plan, price, details } = menu
              return (
                <div
                  key={index}
                  className={`flex flex-col justify-center bg-white p-8 text-start rounded-2xl w-full h-100 transition hover:translate-y-1 hover:bg-[#7014C1] hover:text-white ${
                    index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <span className='text-2xl pb-4'>{plan}</span>
                  <h1 className='text-4xl pb-12 font-bold'>
                    ${price}
                    <span className='text-[1.1rem]'>/Year</span>
                  </h1>
                  {details.map((detail) => {
                    return (
                      <p className='pb-4'>
                        <i className='fa-solid fa-check pr-2'></i> {detail}
                      </p>
                    )
                  })}
                </div>
              )
            })
          : yearlyPlansMenu.map((menu, index) => {
              const {
                id,
                plan,
                price: { first, second },
                details,
              } = menu
              return (
                <div
                  key={index}
                  className={`flex flex-col justify-center bg-white p-8 text-start rounded-2xl w-full h-100 transition hover:translate-y-1 hover:bg-[#7014C1] hover:text-white ${
                    index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <span className='text-2xl pb-4'>{plan}</span>
                  <h1 className='text-4xl pb-12 font-bold'>
                    ${first}{' '}
                    <span className='text-[#a2a2a2] line-through'>
                      ${second}
                    </span>
                    <span className='text-[1.1rem]'>/Year</span>
                  </h1>
                  {details.map((detail) => {
                    return (
                      <p className='pb-4'>
                        <i className='fa-solid fa-check pr-2'></i> {detail}
                      </p>
                    )
                  })}
                </div>
              )
            })}
      </div>
    </section>
  )
}

export default pricing
