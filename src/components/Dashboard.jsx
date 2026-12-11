import { useContext, useMemo, useState } from "react"
import { TransactionContext } from "./reducer/TransactionProvider"
import { contextuse } from "./Contextprovider";
import { coins } from "./API/coins";
import { Link } from "react-router-dom";
import { CircleFadingPlus, LucideWalletCards } from "lucide-react";
import Chart from "./topping/Chart";
import MyCalendar from "./topping/Calendar";
import Header from "./Header";
import History from "./History";

export default function Dashboard() {

    const { transactions } = useContext(TransactionContext);
    const { budget, setBudget, unit, setUnit, theme, setTheme, balance, setBalance } = useContext(contextuse)
    const [isopen, setIsopen] = useState(false)
    const [chargeAmount, setChargeAmount] = useState("")
    const recentTransaction = [...transactions]
        .slice(-3)
        .reverse()

    const totalIncome = useMemo(() => {
        return transactions
            .filter((item) => item.type === "خرید")
            .reduce((sum, item) => sum + item.totalVal, 0)
    }, [transactions]);


    const totalExpense = useMemo(() => {
        return transactions
            .filter((item) => item.type === "فروش")
            .reduce((sum, item) => sum + item.totalVal, 0)
    }, [transactions])

    /// مبلغ دارایی
    const currentBalance = balance;

    ////انتخاب واحد پول
    // const dollarRate = Number(
    //     coins.find((coin) => coin.base === "USDT")?.price || 0
    // )
    const [dollarRate, setDollarRate] = useState(190000)

    const convertPrice = (price) => {
        return unit === "دلار" ? price / dollarRate : price
    }
    ////
    // دکمه شارژ
    const chargeWallet = () => {
        console.log("charge:", chargeAmount)
        console.log("old balance:", balance)
        setBalance(prev => prev + Number(chargeAmount))
        setChargeAmount("")
        setIsopen(false)
    }
    ///////


    return (
        <>
            <div className="bg-white min-h-screen w-full ">


                <div className="gap-6 px-5 py-10 md:flex-col md:justify-around md:px-12 md:py-8 ">

                    <div className=" w-full md:w-full rounded-3xl mt-5" dir="">
                        <div className="">
                            <select
                                className="border border-[#CF6563] w-20 hover:bg-[#F3D8D8] rounded-xl p-1"
                                value={unit}
                                onChange={(e) => setUnit(e.target.value)}>
                                <option className="" value="تومان">تومان</option>
                                <option className="" value="دلار">دلار</option>
                            </select>
                        </div>


                        <div className="flex justify-between" dir="rtl">

                            <div className="flex flex-col ">
                                <div>

                                    <div className="flex ">
                                        <h1 className="text-3xl text-[#270C0C] font-bold  ">
                                            موجودی کیف پول</h1>
                                        <p className="text-xl my-2 mx-15">
                                            {convertPrice(currentBalance).toLocaleString()} {unit}</p>
                                    </div>

                                    <button className="w-3/6 bg-[#9C3230] mt-10 mr-20 p-2 text-white font-bold rounded-xl"
                                        onClick={() => setIsopen(true)}>
                                        شارژ کیف پول
                                    </button>
                                    {isopen && (
                                        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">

                                            <div className="bg-white p-4 rounded-2xl w-96">

                                                <button onClick={() => setIsopen(false)}>
                                                    X
                                                </button>

                                                {/* <input>
                                       مبلغ خود را وارد کنید
                                    </input> */}
                                                <form className="h-50" onSubmit={(e) => {
                                                    e.preventDefault()
                                                    chargeWallet()
                                                }}>
                                                    <h2 className="text-center font-bold text-[#1B0908">شارژ کیف پول</h2>
                                                    <div className="flex flex-col my-8">
                                                        <label className="text-center m-2 font-light">مبلغ شارژ</label>
                                                        <input onChange={(e) => setChargeAmount(e.target.value)}
                                                            placeholder="مبلغ به تومان"
                                                            className="border rounded-sm m-2 self-center text-center p-2" dir="rtl"></input>
                                                        <button type="submit" className=" border rounded-sm w-20 self-center p-1 my-2 bg-[#752524] text-white">
                                                            تایید</button>
                                                    </div>



                                                </form>



                                            </div>

                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* /// */}
                            
<div className="bg-[#F3D8D8] rounded-2xl p-5 w-100  m-5">

  <div className="flex items-center justify-between mb-5">
    <h2 className="text-[#270C0C] font-bold text-lg">
      آخرین تراکنش‌ها
    </h2>

    <Link
      to="/history"
      className="text-[#9A3232] text-sm hover:text-[#C13E3E]"
    >
      مشاهده همه
    </Link>
  </div>

  <div className="space-y-3">
    {recentTransaction.length > 0 ? (
      recentTransaction.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between p-3 rounded-xl bg-[#F3D8D8]"
        >

          <div>
            <p className="text-[#270C0C] font-medium">
              {item.title}
            </p>

            <p className="text-[#C13E3E] text-xs mt-1">
              {item.date} - {item.currency}
            </p>
          </div>

          <div className="text-left">
            <p className="text-[#270C0C] font-semibold">
              {Number(item.totalVal).toLocaleString()}
            </p>

            <span className="text-xs text-[#C13E3E]">
              {item.type}
            </span>
          </div>

        </div>
      ))
    ) : (
      <p className="text-slate-400 text-center py-6">
        هنوز تراکنشی ثبت نشده است.
      </p>
    )}
  </div>

</div>

                        </div>

                    </div>
                </div>


                <div>
                    <div className="flex flex-row md:flex-row md:justify-around items-center mt-5">
                        <div className="w-full md:w-1/2 mx-5">
                            <div className=" shadow-[0_0_25px_rgba(56,189,248,0.08)] rounded-3xl h-50
                      content-center px-10 bg-[#E7B2B1] text-white " dir="rtl">
                                <h3 className="text-2xl font-semibold my-3 text-[#270C0C]">کل خرید</h3>
                                <p className="text-[#742525] font-bold mx-1">
                                    {convertPrice(totalIncome).toLocaleString()}  {unit}
                                </p>
                            </div>
                        </div>

                        <div className="w-full md:w-1/2 mx-5">
                            <div className=" shadow-[0_0_25px_rgba(56,189,248,0.08)] rounded-3xl  h-50
                   content-center px-10 bg-[#E7B2B1]" dir="rtl">
                                <h3 className="text-2xl font-semibold my-3 text-[#270C0C]">کل فروش</h3>
                                <p className="text-[#742525] font-bold mx-1 ">
                                    {convertPrice(totalExpense).toLocaleString()} {unit} </p>
                            </div>
                        </div>
                    </div>
                    {/* //// */}


                </div>

            </div>
            {/* </div> */}
        </>
    )
}