import { Link } from "react-router-dom";
import { footMenu, footSocial } from "../utilities/footer";

export const Footer = () => {
    const help = footMenu.find(e => e.title === "Help");
    const policies = footMenu.find(e => e.title === "Policies");
    const company = footMenu.find(e => e.title === "Company");

    return (
        <footer className="w-full bg-black text-gray-300">
            {/* TOP SECTION */}
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-10">

                {/* BRAND COLUMN */}
                <div className="md:col-span-2">
                    <h2 className="text-xl font-semibold text-white mb-3">
                        Tech-Shop
                    </h2>
                    <p className="text-sm mb-4 max-w-sm">
                        Subscribe to our Email alerts to receive early discount offers, and new products info.
                    </p>

                    <div className="flex gap-2 flex-col">
                        <input
                            type="email"
                            placeholder="Email Address*"
                            className="bg-transparent border border-gray-500 px-3 py-2 w-full max-w-xs text-sm outline-none focus:border-white"
                        />
                        <button className="bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 transition w-32 cursor-pointer">
                            Subscribe
                        </button>
                    </div>
                </div>

                {/* HELP */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Help</h3>
                    <ul className="space-y-2 text-sm">
                        {help.menu.map(item => (
                            <li key={item.id}>
                                <Link to={item.path} className="hover:text-white transition">
                                    {item.link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* POLICIES */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Policies</h3>
                    <ul className="space-y-2 text-sm">
                        {policies.menu.map(item => (
                            <li key={item.id}>
                                <Link to={item.path} className="hover:text-white transition">
                                    {item.link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* COMPANY */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Company</h3>
                    <ul className="space-y-2 text-sm">
                        {company.menu.map(item => (
                            <li key={item.id}>
                                <Link to={item.path} className="hover:text-white transition">
                                    {item.link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* BOTTOM BAR */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm">
                        2025 | All Rights Reserved ©
                    </p>

                    <div className="flex gap-4 text-lg">
                        {footSocial.map(item => (
                            <Link
                                to={item.path}
                                key={item.id}
                                className="hover:text-white transition"
                            >
                                {item.icon}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};
