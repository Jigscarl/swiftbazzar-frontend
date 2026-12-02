import {ShoppingBag, ShoppingCart, Search, MapPin, Menu, UserRound} from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
    const {itemCount} = useCart();
    return (
        <header className= "sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-20 flex items-center justify-between gap-6">
                    <a href="/" className="flex items-center gap-2 shrink-0">
                     <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center">
                        <ShoppingBag className="text-white" size={23}/>
                     </div>
                     <h1 className="text-xl font-bold text-emerald-700 dark:text-emerald-400">Swift<span className="text-yellow-500">Bazaar</span></h1>
                     <p className="text-xs text-gray-500 dark:text-gray-400">Commerce Made Easy</p>
                    </a>
                    <div className="hidden md:flex flex-1 max-w-xl">
                        <div className="flex items-center w-full border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 px-4 focus-within:ring-2 focus-whithin:ring-emerald-500">
                            <Search size={19} className="text-gray-400"/>
                            <input type="text" placeholder="Search products, shops and more.." className="w-full bg-transparent outline-none px-3 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400"/>
                            <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg text-sm font-medium transtion-colors">
                                Search
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="hidden lg:flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-emerald-600">
                            <MapPin size={19} className="text-emerald-600"/>
                            <div className="text-left">
                                <p className="text-xs text-gray-400">Deliver to</p>
                                <p className="font-medium">Select location</p>
                            </div>
                        </button>
                        <ThemeToggle/>

                        <Link to="/cart" aria-label={`Shopping cart, ${itemCount} items`} className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-emerald-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200">
                            <ShoppingCart size={21}/>
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-5 h-5 px-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full">
                                    {itemCount > 99 ? "99+" : itemCount}
                                </span>
                            )}
                        </Link>

                        <Link to="/login" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium hover:bg-emerald-50 dark:hover:bg-gray-800 transition-colors">
                          <UserRound size={18}/>
                          <span className="hidden sm:inline">Account</span>
                        </Link>
                        <button className="md:hidden p-2 text-gray-700 dark:text-gray-200"><Menu size={23}/></button>
                    </div>
                </div>
            </div>
        </header>
    );
}