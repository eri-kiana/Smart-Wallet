import { useContext, useEffect } from "react"
import { contextuse } from "./Contextprovider"
import { coins } from "./API/coins"
import { Link } from "react-router-dom"

export default function Price(){

    
    // const {coins,setCoins} = useContext(contextuse)

    
    
    return(
        <div className="bg-white">
        <div className="grid grid-cols-3 p-5 shadow-[0_0_25px_rgba(56,189,248,0.08)] rounded-4xl  bg-white" dir="rtl">

            {coins.map((coin)=> (
                <Link to="/transaction">
                    <div key={coin.base}
                className="p-3 text-center  rounded-2xl">
                    
                    <h3 className="font-bold text-left text-[#4D1919]">{coin.name}</h3>
                    <p className="border-b rounded-xl pb-2 text-[#9A3232]">
                        {Number(coin.price).toLocaleString()} تومان
                    </p>
                </div>
                </Link>
                
            ))}
        </div>
        </div>
    )
}