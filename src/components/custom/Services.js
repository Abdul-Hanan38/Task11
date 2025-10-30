import React from 'react'
import { FaPencilRuler } from "react-icons/fa";
import { FaBriefcaseMedical } from "react-icons/fa";
import { FaGears } from "react-icons/fa6";
import ServicesCard from './ServicesCard';

function Services() {
    const data='lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
  return (
     <div className="max-sm:ml-2 ml-20 max-sm:mr-2 mr-20">
        <h1 className="text-xl mt-10 text-white">
          Services I offer
        </h1>
        <p className="text-sm mt-5 text-white">
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          lorem ipsum dolor sit amet, consectetur adipiscing elit. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="grid max-sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div><ServicesCard Icon={<FaPencilRuler className="mx-auto text-2xl" />} title={"Title1"} data={data} subTitle={"Sub title 1"}/></div>
        <div><ServicesCard Icon={<FaBriefcaseMedical className="mx-auto text-2xl" />} title={"Title2"} data={data} subTitle={"Sub title 1"}/></div>
        <div><ServicesCard Icon={<FaGears className="mx-auto text-4xl" />} title={"Title3"} data={data} subTitle={"Sub title 1"}/></div>
        </div>
      </div>
  )
}

export default Services