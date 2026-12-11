import { useContext, useState } from "react";
import { popularCoins } from "./API/favorite"
import { TransactionContext } from "./reducer/TransactionProvider";
import { coins } from "./API/coins";
import { contextuse } from "./Contextprovider";

export default function Transaction(){
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("");
    const [currency , setCurrency] = useState("");
    const [error , setError] = useState({});
    const {dispatch, transactions , unit} = useContext(TransactionContext)
    const {balance , setBalance} = useContext(contextuse)

    // برای محاسبه مقدار
    const selectedcoin = coins.find(
        (coin) => coin.name === currency
    )
    const totalVal = Number(amount)*Number(selectedcoin?.price || 0);
    //////
    
    


    const submitHandle = (e) => {
        e.preventDefault();

        if(type === "خرید" && totalVal > Number(balance)){
            alert("بودجه شما برای این خرید کافی نیست");
            return;
        }
        
        
        if(type === "خرید"){
            setBalance(prev => Number(prev) - totalVal)
        }if (type === "فروش"){
            setBalance(prev => Number(prev) + totalVal)
        }

        setTitle("");
        setAmount("");
        setType("");
        setCurrency("");

        if(!title.trim()){
        setError(prev => ({
            ...prev,
            title:"شرح را وارد کنید!"
        })) 
    }else{
            setError(prev=> ({
                ...prev,
                title:""
            }))
        };

    if (!amount || Number(amount) <= 0 ){
        setError(prev => ({
            ...prev,
            amount:"مبلغ را وارد کنید!"
        }))
    }else{
        setError(prev=> ({
                ...prev,
                amount:""
            }))
    }

    if(!currency){
        setError(prev => ({
            ...prev,
            currency:"ارز خود را انتخاب کنید!"
        }))
    }else{
        setError(prev => ({
            ...prev,
            currency:""
        }))
    }
    
    if(!type){
        setError(prev => ({
            ...prev,
            type: "نوع تراکنش را وارد کنید"
        }))
    }else{
        setError(prev => ({
            ...prev,
            type:""
        }))
    }
        
        const newTransaction = {
            id: Date.now(),
            title: title,
            amount: Number(amount),
            type: type,
            currency: currency,
            date: new Date().toLocaleDateString(),
            totalVal: totalVal
        };
        dispatch({
            type: "ADD",
            payload: newTransaction
        });

    };

    

    
    return(
        
        <div className=" w-full min-h-screen 
         text-wallet-text bg-white py-10">
        <form onSubmit={submitHandle} className="">
            <div className="bg-[#F9ECEC] rounded-3xl shadow-[0_0_25px_rgba(56,189,248,0.08)] 
            m-auto md:w-1/2 p-15 text-black " dir="rtl">


                <div>

                </div>
                <div className="flex flex-col m-2 p-1">
                    <label className="p-2">مبلغ </label>
                    <input type="number" 
                    className="border  border-sky-400/10 rounded-xl p-2 hover:bg-[#E6B2B2]"
                    onChange={(e)=> setAmount(e.target.value)} ></input>
                    {error.amount && (
                         <p className="font-light text-wallet-expense">{error.amount}</p>
                    )}
                </div>
    

                <div className="flex flex-col m-2 p-1">
                    <label className="p-2">شرح تراکنش</label>
                    <input 
                    type="text" 
                    className="border border-sky-400/10 rounded-xl p-2 hover:bg-[#E6B2B2]"
                    onChange={(e)=> setTitle(e.target.value)}></input>
                    {error.title && (
                        <p className="font-light text-wallet-expense">{error.title}</p>
                    )}
                </div>


                <div>
                    {/* <label>انتخاب ارز</label> */}
                    <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="border  border-sky-400/10 rounded-xl m-3 my-4 p-2 hover:bg-[#E6B2B2]">
                        <option value="">انتخاب ارز</option>
                        {coins.map((coin)=> (
                            <option key={coin.id} value={coin.name}>
                                {coin.name}
                                {/*    {Number(coin.price).toLocaleString()} {unit} */}
                            </option>
                        ))}
                        
                    </select>
                    {error.currency && (
                         <p className="font-light text-wallet-expense">{error.currency}</p>
                    )}
                </div>
    
                <div className="border border-sky-400/30 p-5 rounded-2xl m-2 my-4">
                    <p>مبلغ نهایی: 
                        {totalVal.toLocaleString()} {unit}
                        
                    </p>
                </div>

                
    
                <div className="my-4 mx-6">
                    <div className="flex gap-6 ">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="type"
                          value="خرید"
                          checked= {type === "خرید"}
                          onChange={(e)=> setType(e.target.value)}
                        />
                        خرید
                      </label>
                    
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="type"
                          value="فروش"
                          checked={type === "فروش"}
                          onChange={(e)=> setType(e.target.value)}
                        />
                        فروش
                      </label>
                    </div>
                </div>
    
                {/* <div>
                    <input 
                    type="date"
                    className="border"
                    onChange={(e)=> setDate(e.target.value)}></input>
                </div> */}
                <div className="flex justify-center">
                    <button className="bg-[#9C3230] p-4 w-1/2 rounded-xl hover:bg-[#9f413f] text-wallet-text"
                     type="submit">Submit</button>
                </div>
            </div>
        </form>


        {/*
        <div className="border p-20">
            <div>
                 {popularCoins.map((coin)=>(
                    <div key={coin.id}
                    className="flex justify-between" dir="rtl">
                        <div>
                            <span>
                                <h3>{coin.name}</h3>
                            </span>
                            <span>
                                 <p>{coin.persianName}</p> 
                            </span>
                        </div>
                        <div>
                            <span>{Number(coin.price).toLocaleString()} rial</span>
                        </div>
                        
                        
                    </div>
                ))} 
            </div>
        </div>*/}
        </div>
    )
}