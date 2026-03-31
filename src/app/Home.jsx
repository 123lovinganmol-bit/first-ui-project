import React from 'react'
import { useState, useEffect } from 'react';
import { LuArrowBigRight } from "react-icons/lu";
import { LuArrowBigLeft } from "react-icons/lu";
import { useContext } from 'react';
import { ThemeContext } from './context'


function Home() {
    const { darkMode, toggleTheme } = useContext(ThemeContext);
    const [val, setstate] = useState(0)
    useEffect(() => {
        const interval = setInterval(() => {
            setstate((prev) =>
                prev = (prev + 1) % value.length
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [])

    function nextslide() {
            setstate((prev) =>
            (prev+1)%value.length
            );
    }
    function prevslide() {
            setstate((prev) =>
            prev===0? (value.length)-1:(prev-1)%value.length
            );
    }

    let value = [
        {
            elements: "Slide 1",
            image: "imgmain.jpg"
        },
        {
            elements: "Slide 2",
            image: "imgcard.jpg"
        },
        {
            elements: "Slide 3",
            image: "bgimg.jpg"
        }
    ]

    return (
        <div className={`w-full top-100 ${darkMode==="dark"?"bg-slate-500 text-blue-800":"bg-white"}`}>
            <div className='h-250 md:h-screen'>
                <div className='z-0'>
                    <img className='h-screen w-full absolute z-0' src={value[val].image} alt="" />
                </div>
                <button className="z-10 absolute right-0 top-100 bg-white opacity-30 rounded-2xl mr-5" onClick={nextslide}><LuArrowBigRight className='w-10 h-10'/>
</button>
            <button className="z-10 absolute top-100 bg-white opacity-30 rounded-2xl ml-5" onClick={prevslide}><LuArrowBigLeft className='w-10 h-10'/>
</button>
                <div className='absolute text-white z-1 flex-col items-center h-screen p-10 w-full'>
                    <div>
                        <h1 className={`text-4xl font-bold md:w-80 leading-15 overflow-auto ${darkMode==="dark"?"text-yellow-500":""}`}>A decade of experience as
                            an Orthopaedician.</h1>
                        <p className={`pt-5 md:w-70 ${darkMode==="dark"?"text-yellow-500":""}`}>Experience best-in-class consultation & treatment plans</p>
                    </div>
                    <div className='w-full border-2 mt-5 md:mt-60 mb-5'></div>
                    <div className='hidden md:flex justify-around mt-5 mb-5'>
                        <p>1</p>
                        <p>2</p>
                        <p>3</p>
                    </div>
                    <div className='grid md:grid-cols-3'>
                        <div className='bg-[#364F59] p-5 m-2 md:mr-5 h-60 border-2 overflow-auto'>
                            <p>Clinic Location</p>
                            <p className='pt-5'> NMC Specialty Hospital, Dubai Al Nahda 2, Dubai, UAE Providing comprehensive pediatric, neonatal & emergency care in a modern clinical environment.</p>
                            <button className='w-20 h-10 bg-white text-black mt-5'>Contact Us</button>
                        </div>
                        <div className='bg-[#364F59] p-5 m-2 md:mr-5 h-60 border-2 overflow-auto'>
                            <p>Clinic Location</p>
                            <p className='pt-5'> NMC Specialty Hospital, Dubai Al Nahda 2, Dubai, UAE Providing comprehensive pediatric, neonatal & emergency care in a modern clinical environment.</p>
                            <button className='w-20 h-10 bg-white text-black mt-5'>Contact Us</button>
                        </div>
                        <div className='bg-[#364F59] p-5 m-2 h-60 border-2 overflow-auto'>
                            <p>Clinic Location</p>
                            <p className='pt-5'> NMC Specialty Hospital, Dubai Al Nahda 2, Dubai, UAE Providing comprehensive pediatric, neonatal & emergency care in a modern clinical environment.</p>
                            <button className='w-20 h-10 bg-white text-black mt-5'>Contact Us</button>
                        </div>
                    </div>
                </div>
            </div>



            <div className='md:h-screen md:flex items-center p-15 justify-between'>
                <div className='w-full md:w-1/4'>
                    <h1 className='text-3xl font-bold text-gray-500'>DR.
                        Gaurav Jadon MBBS, DCH, DNB Pediatrics, EBP (Europe)</h1>
                </div>
                <div className='w-full md:w-1/2'>
                    <p>Dr. Gaurav Jadon is a highly experienced Consultant Pediatrician with 28 years of clinical expertise across India, Kuwait, and the UAE. He specializes in General Pediatrics, Neonatology, and Pediatric Intensive Care, offering compassionate and evidence-based care for newborns, infants, and children.
                        He currently serves at NMC Specialty Hospital, Dubai, and is recognized for his commitment to child health, medical education, and international research.</p>
                </div>
            </div>



            <div className='bg-black h-30 flex justify-center items-center'>
                <button className='h-8 w-25 bg-gray-600'>Read More</button>
            </div>


            <div className=''>
            <div className='relative'>
                <img className='w-full h-350 md:h-screen absolute' src="bgimg1.jpg" alt="" />
            </div>
            <div className='relative md:flex justify-between md:h-screen p-10 items-center'>
                <img className='w-full md:w-50 h-100' src="Group 3.png" alt="" />
                <img className='w-full md:w-50 h-130' src="Group 4.png" alt="" />
                <img className='w-full md:w-50 h-100' src="Group 5.png" alt="" />
            </div>
            </div>



            <div className='md:h-screen md:flex justify-between items-center text-gray-500 p-5'>
                <div className='md:w-1/2 flex justify-center'>
                    <img className='md:w-100 md:h-100 rounded-2xl' src="imgprofile.jpg" alt="" />
                </div>
                <div className='md:w-1/2'>
                    <h1 className='text-2xl font-bold flex justify-center'>Areas of Expertise</h1>
                    <p className={`text-2xl pt-10`}>Leading Consultant Pediatrician with 28 years of experience in General Pediatrics, Neonatology, and Pediatric Intensive Care. Trusted for compassionate, evidence-based care.</p>
                    <div className='flex justify-end pt-10'>
                        <button className={`md:w-30 h-10 bg-[#2E424D]`}>Read More</button>
                    </div>
                </div>
            </div>



            <div className='md:flex justify-around items-center bg-[#D9D9D9] md:h-30 p-10'>
                <div>
                    <p className='text-2xl text-[#5B8291]'>In case of EMERGENCY, call +91 9701757017</p>
                </div>
                <div>
                    <button className='bg-[#2E424D] p-2 m-5'>Or Send Us Message</button>
                </div>
            </div>



            <div className='text-center md:h-screen flex items-center p-10'>
                <div>
                    <h1 className='text-3xl font-bold text-[#5B8291] pb-5'>Why Choose Dr. Gaurav Jadon</h1>
                    <p className='text-[#5B8291] pb-5'>Dr. Gaurav Jadon brings 28 years of pediatric expertise across India, Kuwait, and the UAE. His practice blends clinical excellence, compassion, and evidence-based care, making him a trusted pediatrician for families across the region.</p>
                    <p className='text-[#5B8291] pb-5'>With strong expertise in General Pediatrics, Neonatology, and Pediatric Intensive Care, he has managed a wide range of complex newborn and childhood conditions. Dr. Jadon has cared for premature babies, critically ill children, and acute emergencies, while also guiding routine pediatric care, growth monitoring, and preventive health.
                        In addition to his clinical work, he has played an active role in training medical residents, leading clinical audits, and contributing to international conferences and research. His commitment to continuous learning and quality improvement reflects his dedication to raising pediatric care standards.</p>
                    <p className='text-[#5B8291]'>He offers expert care across a broad spectrum of pediatric and neonatal conditions, providing comprehensive support from infancy through adolescence.</p>
                </div>
            </div>




            <div className='md:h-screen md:flex justify-around'>
                <div className='bg-[#E8E8E8] p-7 m-5'>
                    <img src="imgcard.jpg" alt="" />
                    <p className='text-2xl font-bold mt-5 mb-5'>Newborn & Neonatal Care</p>
                    <p className='text-[#5B8291] text-2xl'>Comprehensive care for newborns, including premature babies and NICU-level support. Expert in neonatal resuscitation, ventilation, surfactant therapy, and management of high-risk newborn conditions.</p>
                </div>
                <div className='bg-[#E8E8E8] p-7 m-5'>
                    <img src="imgcard.jpg" alt="" />
                    <p className='text-2xl font-bold mt-5 mb-5'>Newborn & Neonatal Care</p>
                    <p className='text-[#5B8291] text-2xl'>Comprehensive care for newborns, including premature babies and NICU-level support. Expert in neonatal resuscitation, ventilation, surfactant therapy, and management of high-risk newborn conditions.</p>
                </div>
                <div className='bg-[#E8E8E8] p-7 m-5'>
                    <img src="imgcard.jpg" alt="" />
                    <p className='text-2xl font-bold mt-5 mb-5'>Newborn & Neonatal Care</p>
                    <p className='text-[#5B8291] text-2xl'>Comprehensive care for newborns, including premature babies and NICU-level support. Expert in neonatal resuscitation, ventilation, surfactant therapy, and management of high-risk newborn conditions.</p>
                </div>
            </div>
            <div className='flex justify-center'>
                <button className='md:w-40 h-10 bg-[#2E424D] p-2 text-[#5B8291] m-5'>View More</button>
            </div>
            <div className='bg-[#D9D9D9] h-screen flex items-center justify-center'>
                <div className='w-full'>
                    <div className='flex justify-around'>
                        <div>
                            <img src="logo01.png" alt="" />
                        </div>
                        <div>
                            <img src="logo02.png" alt="" />
                        </div>
                        <div>
                            <img src="logo03.png" alt="" />
                        </div>
                    </div>
                    <div className='flex justify-around'>
                        <div>
                            <img src="logo04.png" alt="" />
                        </div>
                        <div>
                            <img src="logo05.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>

            <div className='text-center flex items-center justify-center h-screen'>
                <img className='w-full h-screen absolute' src="bgimg.jpg" alt="" />
                <p className='md:text-2xl absolute text-white'>Dr. Gaurav Jadon is a Consultant Pediatrician with over 28 years of post-specialization experience across India, Kuwait, and the UAE. He specializes in General Pediatrics, Neonatology, and Pediatric Intensive Care, combining clinical expertise with academic leadership. Certified by the European Board of Pediatrics, Dr. Jadon serves at NMC Specialty Hospital, Dubai. He actively contributes to teaching, clinical audits, and international research forums. Passionate about pediatric education and evidence-based practice, he continues to advance child health standards in the GCC region through compassionate care and lifelong learning.</p>
            </div>

            <div className='flex justify-center items-center'>
                {/* <img className='w-250 h-150' src="mapimg.png" alt="" /> */}
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d218847.43660904898!2d75.7902066!3d31.012561600000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1770700504282!5m2!1sen!2sin" className='w-full h-screen m-10 rounded-2xl'></iframe>

            </div>
        </div>
    )
}

export default Home
