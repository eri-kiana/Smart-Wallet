
import { createContext, useState, useEffect } from "react";

export const contextuse = createContext();

export default function Contextprovider({ children }) {

    const [coins, setCoins] = useState([]);
    const [balance, setBalance] = useState(0);

    // Theme
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "dark";
    });

    const [unit, setUnit] = useState("toman");
    const [budget, setBudget] = useState(0);


    useEffect(() => {
    localStorage.setItem("theme", theme);

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );
}, [theme]);

    return (
        <contextuse.Provider
            value={{
                budget,
                setBudget,
                unit,
                setUnit,
                theme,
                setTheme,
                balance,
                setBalance,
                coins,
                setCoins
            }}
        >
            {children}
        </contextuse.Provider>
    );
}
