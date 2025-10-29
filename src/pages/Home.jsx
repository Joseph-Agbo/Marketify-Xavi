import React from "react";
import { useContext } from "react";
import ShopContext from "../context/ShopContext";

function Home() {
  const {topSelling} = useContext(ShopContext);
  
  return (
    <div>
      <div>
        <div className="bg-[url('/images/marketifystore.jpg')] h-[70vh] bg-no-repeat bg-cover flex flex-col justify-center items-center">
          <div className="text-center space-y-2 sm:w-full md:w-[59%]">
            <h1 className="text-4xl font-bold text-white">
              Discover luxury fashion - Shop the latest trends
            </h1>
            <button className="p-[10px] rounded-sm font-bold bg-amber-500 text-black">
              Shop Now
            </button>
          </div>
        </div>
        <div>
            <h1 className="font-bold py-2 w-[90%] mx-auto"></h1>
          {topSelling.map((product)=>(
            <div key={product.id}>
              <p>{product.img}</p>
              <p>{product.name}</p>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
        <div>
          <p>Testing</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
