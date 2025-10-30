import React from 'react'
import Image from "next/image";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function TopBody() {
    return (
    <div className='text-white'>
        <h1 className="max-sm:text-2xl text-4xl text-center max-sm:mt-5 mt-15 text-blue-300">
          Abdul Hanan
        </h1>
        <h2 className="max-sm:text-xl text-xl text-center mt-2 text-white">
          Front End Developer
        </h2>
        <p className="text-xs text-center max-sm:mt-2 mt-5 text-white max-sm:ml-5 md:ml-10 lg:ml-95 max-sm:mr-5 md:mr-10 lg:mr-95">
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <div className="flex justify-center text-white max-sm:mt-5 mt-10 max-sm:gap-10 gap-40 text-xl">
          <FaFacebook />
          <FaYoutube />
          <FaLinkedin />
        </div>
      
      <Image
        src="/profile.jpg"
        width={200}
        height={200}
        className="rounded-full max-sm:mt-5 mt-10 mx-auto"
        alt='Profile Image'
      />
      </div>
  )
}

export default TopBody