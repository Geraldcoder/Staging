import React from 'react'
import { categoryItems } from '../files'

const about = () => {
  return (
    <section>
      {categoryItems.map((item, index) => {
        const { id, img, title, desc } = item

        const layoutClass =
          index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
        return (
          <div
            key={id}
            className={`flex flex-col ${layoutClass} lg:flex-row px-[12%] items-center text-center`}
          >
            <img className='w-100' src={img} alt='' />
            <div className='text-center flex flex-col items-center justify-center'>
              <h1 className=' text-[1.8rem] font-bold pb-4 text-[#7014C1]'>
                {title}
              </h1>
              <p className='text-[#484848]'>{desc}</p>
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default about
