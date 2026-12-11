
import { Link } from "react-router-dom";
import { useContext } from "react";
import {
    CircleFadingPlus,
    Clock,
    UserRound,
    Wallet,
    Sun,
    Moon
} from "lucide-react";

import { contextuse } from "./Contextprovider";

export default function Header() {

    const { theme, setTheme } = useContext(contextuse);

    const isDark = theme === "dark";

    const headerStyle = isDark
        ? "bg-[#1B0908] text-[#F9ECEB] border-[#5A2929]"
        : "bg-[#F9ECEB] text-[#1B0908] border-[#E0B2B2]";

    const hoverStyle = isDark
        ? "hover:bg-[#3A1B1B]"
        : "hover:bg-[#F3D8D8]";

    return (
        <div
            dir="rtl"
            className={`flex justify-between border-b shadow-lg py-2 ${headerStyle}`}
        >

            <div className="m-2 flex gap-2">

                <Link to="/">
                    <div className={`p-2 rounded-2xl mx-1 ${hoverStyle}`}>
                        <Wallet />
                    </div>
                </Link>

                <Link to="/">
                    <div className={`p-2 rounded-2xl mx-1 ${hoverStyle}`}>
                        <UserRound />
                    </div>
                </Link>

                <Link to="/history">
                    <div className={`p-2 rounded-2xl mx-1 ${hoverStyle}`}>
                        <Clock />
                    </div>
                </Link>

                {/* تغییر تم */}
                <button
                    onClick={() =>
                        setTheme(isDark ? "light" : "dark")
                    }
                    className={`p-2 rounded-2xl mx-1 transition ${hoverStyle}`}
                    title={isDark ? "تم روشن" : "تم تاریک"}
                >
                    {isDark ? <Sun /> : <Moon />}
                </button>

            </div>

            <div className="m-2 flex gap-2">

                <Link to="/prices">
                    <button className={`p-2 rounded-2xl mx-1 ${hoverStyle}`}>
                        قیمت ارز دیجیتال
                    </button>
                </Link>

                <Link to="/transaction">
                    <button className={`flex p-2 rounded-2xl mx-1 ${hoverStyle}`}>
                        <CircleFadingPlus />
                        معامله
                    </button>
                </Link>

            </div>

        </div>
    );
}
