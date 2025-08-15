import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT '} text2={'US'} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img src={assets.about_img} alt="About Us" className="w-full md:max-w-[450px]" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>We are a passionate team dedicated to delivering high-quality products that enhance user experiences. Our commitment to innovation and excellence drives everything we do.</p>
          <p>With years of expertise in web development, design, and customer engagement, we strive to create solutions that are both functional and visually appealing.</p>
          <b>Our Mission</b>
          <p>Our mission is to provide reliable, user-friendly, and innovative services that empower businesses and individuals alike to achieve their goals effectively.</p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={' CHOOSE US'} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>We ensure that every product meets high standards of quality, reliability, and performance.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className='text-gray-600'>Our solutions are designed to be user-friendly and accessible, making your experience seamless.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our team is always ready to assist you and provide support whenever you need it.</p>
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}

export default About
