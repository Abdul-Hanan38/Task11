import React from 'react'

function ServicesCard(props) {
   
  return (
    <div className="bg-gray-100 p-5 rounded-lg mt-10 text-slate-950 text-center">
                {/* <FaPencilRuler className="mx-auto text-2xl" /> */}
                {props.Icon}
                <h1 className="text-sm mt-5">{props.title}</h1>
                <p className="text-xs mt-5 text-left">
                    {props.data}
                </p>
                <h1 className="text-sm mt-5 ">{props.subTitle}</h1>
              </div>
  )
}

export default ServicesCard