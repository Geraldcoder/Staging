import React, { useState } from 'react'
import { faqs } from '../files'

const faq = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className='flex flex-col items-center p-5 w-full'>
      <h1 className='text-3xl font-bold text-[#7014C1] my-8'>
        Frequently Asked Questions
      </h1>

      <div className='w-full'>
        {faqs.map((faq, index) => (
          <div
            key={index}
            className='w-full border border-[#f0f0f0] overflow-hidden'
          >
            <button
              onClick={() => toggleAccordion(index)}
              className='w-full flex justify-between items-center px-4 py-6 text-left hover:bg-[#f0f0f0]'
            >
              <h3 className='font-semibold text-[#333]'>{faq.question}</h3>
              <i
                className={`fa-solid fa-angle-${
                  openIndex === index ? 'up' : 'down'
                } transition-transform duration-300`}
              ></i>
            </button>

            {openIndex === index && (
              <div className='p-4 border-t border-[#f0f0f0] bg-white'>
                <p className='text-[#484848]'>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default faq
