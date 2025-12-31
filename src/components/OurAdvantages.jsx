import { FaTruckFast, FaShieldHalved, FaTags, FaCreditCard } from "react-icons/fa6";

const advantages = [
    {
        icon: <FaTruckFast />,
        title: "Express Delivery",
        desc: "Ships in 24 Hours",
    },
    {
        icon: <FaShieldHalved />,
        title: "Brand Warranty",
        desc: "100% Original products",
    },
    {
        icon: <FaTags />,
        title: "Exciting Deals",
        desc: "On all prepaid orders",
    },
    {
        icon: <FaCreditCard />,
        title: "Secure Payments",
        desc: "SSL / Secure certificate",
    },
];

export const OurAdvantages = () => {
    return (
        <section className="bg-black opacity-85 py-14 px-6 md:px-20 md:h-72 flex flex-col justify-between h-auto">
            <h2 className="text-center text-2xl font-semibold text-gray-300 mb-12">
                Our Advantages
            </h2>

            <div className="flex flex-wrap justify-between gap-10">
                {advantages.map((item, index) => (
                    <div key={index}
                         className="flex items-center gap-4">

                        <span className="text-red-600 text-3xl">
                            {item.icon}
                        </span>

                        <div>
                            <h4 className="text-white font-medium">
                                {item.title}
                            </h4>
                            <p className="text-sm text-gray-400">
                                {item.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

