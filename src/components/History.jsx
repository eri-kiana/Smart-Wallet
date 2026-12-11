import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { TransactionContext } from "./reducer/TransactionProvider";
import { MoveRight } from "lucide-react";

export default function History(){

    const {transactions , dispatch,unit} = useContext(TransactionContext)
    
    const [filter , setFilter] = useState("all")

    const filteredTransactions = transactions.filter((item) => {
        if(filter === "all") return true;

        return item.type === filter;
    });

    // console.log(transactions)
    return(
        <div className="bg-white  w-full min-h-screen pt-10">
            <div className="flex justify-between ">
                <div>
                    <div className="mx-10 p-2 hover:text-[#DA8B8B]">
                        <p>پیگیری تراکنش ها</p> 
                    </div>

                    
                </div>

                <div className="flex mx-10 p-2">
                    <p className="px-4 text-xl">تاریخچه تراکنش ها</p>
                    <Link to="/" className="py-1"><MoveRight/></Link>
                </div>
            </div>

            <div>
                <div className=" m-5" dir="rtl">
                    <div className=" flex justify-between">
                       {/* <div>
                            <p className="p-2 text-2xl font-bold">transactions</p>
                        </div> */}
                        <div>     
                            <button 
                            className="p-2 hover:bg-[#DA8B8B] rounded-t-xl"
                            onClick={() => setFilter("all")}>همه</button>
                            <button 
                            className="p-2 hover:bg-[#DA8B8B] rounded-t-xl"
                            onClick={() => setFilter("خرید")}>خرید</button>
                            <button 
                            className="p-2 hover:bg-[#DA8B8B] rounded-t-xl"
                            onClick={() => setFilter("فروش")}>فروش</button>
                        
                        </div> 
                    </div>
                    
                    

                    {filteredTransactions.map((item) => (
                        
                        <div key={item.id} 
                        className="bg-[#F3D8D8] rounded-2xl">
                            
                            <div className=" flex justify-between p-4 m-4">
                                <div className="content-center">
                                    <h3>{item.title}</h3> 
                                    <p> {item.currency}</p>
                                </div>
                                <div className="content-center">
                                    <p className="">{item.totalVal} تومان </p>
                                    <p className="text-center">{item.type}</p>
                                    
                                </div>
                                
                            </div>

                            <div className="flex justify-between px-4 mx-4">
                                {/* <p className="">مبلغ اولیه : {item.amount} تومان</p> */}
                                <p className="">{item.date}</p>
                                <div>
                                    
                                    <button className="bg-[#9C3230] p-2 m-4 rounded-xl w-20 text-white"
                                        onClick={()=> dispatch({
                                            type:"DELETE",
                                            payload: item.id
                                        })}>delete</button>
                                </div>
                                
                            </div>
                            
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}