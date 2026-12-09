"use client"


import React, { useEffect, useState } from 'react'


const CustomCursor = () => {

    const[position,setPosition]=useState({
        x:0,y:0
    })

    useEffect(()=>{
        const moveCursor=(e:MouseEvent)=>{
            setPosition({
                x:e.clientX,y:e.clientY
            })
        }

        window.addEventListener("mousemove",moveCursor);

        return()=>{
            window.removeEventListener("mousemove",moveCursor)
        }
    },[])

  return (
    <div className='pointer-events-none fixed z-[9999] h-5 w-5 rounded-full border-2 border-blue-500 bg-blue-500/20 transition-transform duration-75' style={{
        left:position.x,top:position.y,transform:"translate(-50%, -50%)",
    }}>        
    </div>
  )
}

export default CustomCursor