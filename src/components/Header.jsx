import { FaSearch, FaUser } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

export const Header = () => {
    return (
        <header className="w-full bg-black text-white">
            <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">

                {/* LOGO */}
                <h1 className="text-2xl font-semibold tracking-wide text-gray-300">
                    Tech-Shop
                </h1>

                {/* ICONS */}
                <ul className="flex items-center gap-6 text-lg">

                    {/* Search */}
                    <li className="cursor-pointer text-gray-300 hover:text-white transition">
                        <FaSearch />
                    </li>

                    {/* Cart */}
                    <li className="relative cursor-pointer text-gray-300 hover:text-white transition">
                        <FaCartShopping />
                        <span className="absolute -top-2 -right-2 bg-red-600 text-xs text-white rounded-full w-4 h-4 flex items-center justify-center">
                            4
                        </span>
                    </li>

                    {/* User */}
                    <li className="cursor-pointer text-gray-300 hover:text-white transition">
                        <FaUser />
                    </li>
                </ul>
            </nav>
        </header>
    );
};
