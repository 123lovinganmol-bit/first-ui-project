import React from 'react'

function Contact() {
  return (
    <div className='md:flex justify-between items-center'>
      <div className='p-10 md:w-1/2'>
        <h1 className='text-3xl font-bold'>Get in Touch</h1>
        <p>Enim tempor eget pharetra facilisis sed maecenas adipiscing. Eu leo molestie vel, ornare non id blandit netus.</p>
        <input className='w-full p-2 mt-3 bg-gray-50' type="text" placeholder='Name' />
        <input className='w-full p-2 mt-3 bg-gray-50' type="email" placeholder='Email' />
        <input className='w-full p-2 mt-3 bg-gray-50' type="number" placeholder='Phone' />
        <button className='bg-[#2E424D] w-full mt-3 p-2'>Submit</button>
      </div>
      <div className='md:w-1/2 flex justify-center p-10'>
        {/* <img className='w-100 h-150' src="mapimg1.png" alt="" /> */}
        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d218847.43660904898!2d75.7902066!3d31.012561600000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1770700504282!5m2!1sen!2sin" width="600" height="450"></iframe>

      </div>
    </div>
  )
}

export default Contact
