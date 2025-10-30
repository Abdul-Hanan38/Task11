'use client'
import React, { useState } from 'react'

const Task9 = () => {
    const [counter, setCounter] = useState(0)

    function increment(){
        if(counter<10){
        setCounter(counter + 1);
        }
        else{
            setCounter(counter);
        }
    }

    function decrement(){
        if(counter>0){
        setCounter(counter - 1);
        }
        else{
            setCounter(counter);
        }
    }
    return (
    <div className='bg-teal-200 h-screen flex flex-col justify-center items-center gap-5'>
        <h2 className='font-bold size-4xl'>Counter Program</h2>
        <h2 className='font-bold size-4xl'>{counter}</h2>
        <div className='size-2xl space-x-5 '>
            <button onClick={
                increment
            } className='bg-blue-400 rounded-2xl px-2'>Add</button>
            <button   onClick={
               decrement
            }  className='bg-blue-400 rounded-2xl px-2'>Subtract</button>
        </div>
    </div> 
  )
}

export default Task9