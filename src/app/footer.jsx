import React from 'react'

function Footer() {
    return (
        <div className='bg-[#1F1F1F] md:h-screen pl-10 pr-10 pt-10 pb-10 overflow-auto'>
            <div className='grid grid-cols-1 md:grid-cols-3 mb-10'>
                <div className='bg-[#617C8B] p-5'>
                    <p>Find a clinic near you</p>
                    <p className='text-2xl'>Find Us On Map</p>
                </div>
                <div className='bg-[#466774] p-5'>
                    <p>Find a clinic near you</p>
                    <p className='text-2xl'>Find Us On Map</p>
                </div>
                <div className='bg-[#30515E] p-5'>
                    <p>Find a clinic near you</p>
                    <p className='text-2xl'>Find Us On Map</p>
                </div>
            </div>
            <div className='text-[#5B8291] xl:flex justify-between'>
                <div className='mt-5 xl:w-1/3 mr-5'>
                    <h1 className='text-2xl font-bold'>About Us</h1>
                    <p className='text-2xl'>Dr. Vivekananda is one of the best orthopaedic surgeons in Hyderabad rendering expert treatment in replacement surgeries, bone trauma diagnosis and holds in-depth knowledge in pathologies around knee & hip joint, treatment and concerned surgeries.</p>
                </div>
                <div className='mt-5 xl:w-1/3 mr-5'>
                    <h1 className='text-2xl font-bold'>Get in Touch</h1>
                    <p className='text-2xl'>Flat no 101, Madhura Heights, 1st floor, opposite Bank of Baroda, Rajeev Nagar, Hyderabad, Telangana – 500018 .</p>
                    <p className='text-2xl'>dr.b.vivekananda@gmail.com</p>
                    <p className='text-2xl'>Phone no.</p>
                </div>
                <div className='mt-5 xl:w-1/3'>
                    <h1 className='text-2xl font-bold'>Additional Link</h1>
                    <p>Core Clinic</p>
                    <p>Service</p>
                    <p>Contact</p>
                    <p>About</p>
                </div>
            </div>

            <div>
                <h1 className='flex justify-center text-3xl text-[#5B8291] font-bold'>Scheduled An Appointment</h1>
                <div>
                    <div className='pr-5 md:flex justify-center'>
                        <input className='w-full md:w-50 bg-white m-5 p-2' type="text" placeholder='First Name' />
                        <input className='w-full md:w-50 bg-white m-5 p-2' type="number" placeholder='Phone No.' />
                    </div>
                    <div className='pr-5 md:flex justify-center'>
                        <input className='w-full md:w-50 bg-white m-5 p-2' type="text" placeholder='Last Name' />
                        <input className='w-full md:w-50 bg-white m-5 p-2' type="email" placeholder='Email' />
                    </div>
                </div>
                <div className='flex justify-center'>
                <button className='bg-[#5B8291] p-3 md:w-40'>Submit</button>
                </div>
            </div>
        </div>
    )
}

export default Footer
