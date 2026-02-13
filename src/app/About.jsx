import React from 'react'

function About() {
  return (
    <div>
      <div className='md:h-screen bg-[#111827] md:flex justify-center items-center p-10'>
        <div className='pl-20 md:w-1/2'>
          <p className='text-white'>Hello, Welcome</p>
          <h1 className='text-3xl font-bold text-white'>I m Dr. Gaurav Jadon</h1>
          <p className='text-gray-500 md:w-80'>Expert in Pediatrics, Neonatology, and Pediatric Intensive
            Care — committed to safe and evidence
            based child healthcare.</p>
          <button className='bg-white p-2 mt-5'>Contact</button>
        </div>
        <div className='md:w-1/2 flex justify-center items-center m-5'>
          <img className='w-100 h-100 rounded-2xl' src="imgprofile.jpg" alt="" />
        </div>
      </div>


      <div className='h-screen'>
        <img className='h-screen w-full absolute blur-sm' src="bgimg.jpg" alt="" />
        <div className='md:flex justify-between absolute p-10 items-center h-screen'>
          <div className='md:w-1/4'>
            <h2 className='text-3xl font-bold text-gray-800 mb-5'>DR.
              Gaurav Jadon
              MBBS, DCH, DNB Pediatrics, EBP (Europe)</h2>
          </div>
          <div className='md:w-1/2'>
            <p className='text-white'>Dr. Gaurav Jadon is an experienced Consultant Pediatrician with 28 years of clinical practice across India, Kuwait, and the UAE. He specializes in General Pediatrics, Neonatology, and Pediatric Intensive Care, providing safe, compassionate, and evidence-based care for newborns, infants, and children.
              Over the years, he has managed a wide range of pediatric and neonatal conditions, including premature newborn care, pediatric emergencies, and complex critical cases. His calm approach, strong clinical judgment, and commitment to medical excellence have earned the trust of families and colleagues alike.
              Dr. Jadon is also actively involved in teaching, clinical audits, and international medical conferences, contributing to the advancement of pediatric healthcare. He currently serves at NMC Specialty Hospital, Dubai, where he continues to deliver high-quality child healthcare with a family-centered and empathetic approach.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
