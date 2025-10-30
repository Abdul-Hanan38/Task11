import React from 'react'
import Image from "next/image";

function Adds() {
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
        <div className="grid max-sm:grid-cols-1 grid-cols-2 gap-10">
          <div>
            <Image
              src="/img1.jpeg"
              width={600}
              height={300}
              className="max-sm:mt-2 mt-10 border-none h-150"
              alt="Image 1"
            />
          </div>
          <div>
            <Image
              src="/img2.jpg"
              width={600}
              height={300}
              className="mt-10 border-none h-150"
              alt="Image 2"
            />
          </div>
          <div>
            <Image
              src="/img3.jpg"
              width={600}
              height={300}
              className="mt-10 border-none h-150"
              alt="Image 3"
            />
          </div>
          <div>
            <Image
              src="/img4.jpeg"
              width={600}
              height={300}
              className="mt-10 border-none h-150"
              alt="Image 4"
            />
          </div>
          <div>
            <Image
              src="/img5.jpeg"
              width={600}
              height={300}
              className="mt-10 border-none h-150"
              alt="Image 5"
            />
          </div>
          <div>
            <Image
              src="/img6.jpg"
              width={600}
              height={300}
              className="mt-10 border-none h-150"
              alt="Image 6"
            />
          </div>

        </div>
      </div>
  )
}

export default Adds