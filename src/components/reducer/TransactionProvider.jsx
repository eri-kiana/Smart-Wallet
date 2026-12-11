import { createContext, useEffect, useReducer } from "react";
import { transactionReducer } from "./transactionReducer";

export const TransactionContext = createContext()

function TransactionProvider({children}){
    const [transactions , dispatch] = useReducer(
        transactionReducer,
        JSON.parse(localStorage.getItem("transactions")) || []
    );

    useEffect(() => {
        localStorage.setItem("transactions" , JSON.stringify(transactions));
    } , [transactions])

    return(
        <TransactionContext.Provider value={{transactions , dispatch}}>
           {children}
        </TransactionContext.Provider>
    )

    
}

export default TransactionProvider;