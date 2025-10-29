import React from "react";

import React from 'react'

function TopSellingCard({img, name, price}) {
  return (
    <div className="h-[400px] rounded-3xl overflow-hidden w-[90%] mx-auto md:w-[22%]">
        <img 
        src={`${img}`} 
        alt="" 
        className="h-[80%] w-full rounded-xl"
        />
        <p>{name}</p>
        <p>{price}</p>
    </div>
  )
}

export default TopSellingCard