import React from 'react'
import { featurePageItems } from '../files'

const features = () => {
  return (
    <section className='p-10'>
      <div className='text-center px-[1%] sm:px-[16%] lg:px-0 lg:grid grid-cols-3'>
        {featurePageItems.map((item) => {
          const { id, icon, title, desc } = item
          return (
            <div key={id} className='p-8 flex flex-col items-center'>
              {icon}
              <h3 className='pt-6 pb-4 text-[1.3rem] font-bold'>{title}</h3>
              <p className='text-[#484848]'>{desc}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default features
