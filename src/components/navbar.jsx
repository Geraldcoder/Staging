import React, { useState } from 'react'
import logo from '../assets/logo.png'
import { menuItems, featureItems } from '../files'

const navbar = () => {
  const [isMenuToggled, setIsMenuToggled] = useState(false)
  const [isFeatureHovered, setIsFeatureHovered] = useState(false)

  return (
    <nav className='flex justify-between lg:px-[10%] px-[2%] py-5 items-center z-10'>
      <a href='#home'>
        <img className='w-58' src={logo} alt='' />
      </a>

      <ul className='hidden md:flex'>
        {menuItems.map((item) => {
          const { id, title, link } = item
          const isFeature = title === 'Features'
          return (
            <li
              key={id}
              className='px-4 text-[#484848] hover:text-black'
              onMouseEnter={() => isFeature && setIsFeatureHovered(true)}
              onMouseLeave={() => isFeature && setIsFeatureHovered(false)}
            >
              <a href={link} className='no-underline focus:text-[#FFB200]'>
                {title}
              </a>
            </li>
          )
        })}
      </ul>
      <div className='md:hidden'>
        <button onClick={() => setIsMenuToggled(!isMenuToggled)}>
          <i className='fa-solid fa-bars text-3xl'></i>
        </button>
        {isMenuToggled && (
          <ul className='absolute top-20 right-0 w-full shadow-2xl p-2 bg-white'>
            {menuItems.map((item) => {
              const { id, title, link } = item
              const isFeature = title === 'Features'
              return (
                <li
                  key={id}
                  className='px-8 py-2 text-[1.5rem] text-[#484848] hover:text-black hover:bg-[#f0f0f0] border-b border-b-[#f0f0f0]'
                  onMouseEnter={() => isFeature && setIsFeatureHovered(true)}
                  onMouseLeave={() => isFeature && setIsFeatureHovered(false)}
                >
                  <a href={link} className='no-underline focus:text-[#FFB200]'>
                    {title}
                  </a>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {isFeatureHovered && (
        <ul className='sm:absolute fixed top-45 md:top-20 md:right-60 lg:w-200 w-100 grid grid-cols-1 lg:grid-cols-2 gap-5 shadow-2xl p-12 rounded-[0.8rem] bg-white z-100'>
          {featureItems.map((item) => {
            const { id, title, desc } = item
            return (
              <li key={id}>
                <h1 className='text-[#7014C1] text-[1.3rem] pb-2 font-bold'>
                  {title}
                </h1>
                <p>{desc}</p>
              </li>
            )
          })}
        </ul>
      )}
    </nav>
  )
}

export default navbar
