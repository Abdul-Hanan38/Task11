import React from 'react'

function Header() {
    return (
        <div className="flex justify-between max-sm:pt-2 pt-5 max-sm:pl-2 max-sm:pr-2 pl-20 pr-20 max-sm:gap-90% gap-80% ">
            <h1 className='text-white'>NextJs</h1>
            <button className="bg-blue-400 w-20 p-1 rounded-sm h-6 text-xs">Cv</button>
        </div>
    )
}

export default Header