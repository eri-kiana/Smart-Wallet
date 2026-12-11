import { useReducer } from "react";




export function transactionReducer(state, action){
    switch(action.type) {
        
        case "ADD":
            return[...state , action.payload];

        case "DELETE":
            return state.filter(
                (transaction) => transaction.id !== action.payload
            );

        default:
            return state;
    }
}