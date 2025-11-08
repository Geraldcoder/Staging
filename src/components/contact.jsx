import React from 'react'

const contactItems = [
  {
    id: 1,
    icon: <i class='fa-solid fa-location-dot text-4xl text-[#7014C1]'></i>,
    title: 'Location',
    desc: 'Suite 301, Elyon Plaza 1st Avenue, Gwarinpa 900108, Abuja, Nigeria.',
  },
  {
    id: 2,
    icon: <i class='fa-solid fa-envelope text-4xl text-[#7014C1]'></i>,
    title: 'General Enquiry',
    desc: 'contact@dexbubble.com',
  },
  {
    id: 3,
    icon: <i class='fa-solid fa-envelope text-4xl text-[#7014C1]'></i>,
    title: 'Partnership & Business Enquiry',
    desc: 'partnership@dexbubble.com',
  },
]

const contact = () => {
  return (
    <section className='flex flex-col items-center p-5 w-full'>
      <h1 className='text-3xl text-[#7014C1] my-8 font-bold'>Let's Connect</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full p-8'>
        {contactItems.map((item, index) => {
          const { id, icon, title, desc } = item
          return (
            <div
              key={index}
              className={`flex flex-col justify-center bg-[#f0f0f0] p-8 text-start rounded-2xl w-full h-70 ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }
                  `}
            >
              <span className='text-2xl pb-3'>{icon}</span>
              <h1 className='text-2xl pb-3 font-bold'>{title}</h1>
              <p className='pb-4 text-[#484848]'>{desc}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default contact
