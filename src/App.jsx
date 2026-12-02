import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Store, Smartphone, Shirt, Laptop, Home as HomeIcon, Sparkles } from "lucide-react";

import Navbar from "./components/common/Navbar";
import Cart from "./pages/customer/Cart";
import FeaturedProducts from "./components/marketplace/FeaturedProducts";
import Categories from "./components/marketplace/Categories";
import CategoryProduct from "./pages/public/CategoryProduct";
import ProductDetails from "./pages/public/ProductDetails";
import SearchResults from "./pages/public/SearchResults";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import forgotPassword from "./pages/auth/ForgotPassword";

function Home(){
  const categories = [
    {
      name: "Electronics",
      description: "Phones, Laptops and Gadgets",
      icon: Smartphone,
    },
    {
      name: "Fashion",
      description: "Clothing, Shoes and Accessories",
      icon: Shirt,
    },
    {
      name: "Home & Living",
      description: "Everything for your home",
      icon: HomeIcon,
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Navbar/>

      <section  className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16}/>
              Your neighbourhood marketplace
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Shop smarter.
              <br/>
              <span className="text-emerald-700 dark:text-emerald-400">
                Live better
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
              Discover products from local vendors, connect with nearby businesses and get your purchases delivered conviniently to your doorstep
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-xl font-semibold transition-colors">
                Start shopping
                <ArrowRight size={19}/>
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 px-7 py-3.5 rounded-xl font-semibold transition-colors">
                 Become a vendor
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4">
              <div>
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <ShoppingBag size={20}/>
                  <span className="font-bold text-sm">Local</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Shopping</p>
              </div>
              <div >
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <Truck size={20}/>
                  <span className="font-bold text-sm">Flexible</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Delivery</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck size={20}/>
                  <span className="font-bold text-sm">Secure</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Shopping</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-emerald-100 dark:bg-emerald-950 rounded-3xl p-8 sm:p-12 min-h-[350px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-yellow-300 rounded-full opacity-70 blur-2xl"/>
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-emerald-400 rounded-full opacity-40 blur-2xl"/>
              <div className="relative text-center">
                <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white dark:bg-gray-800 rounded-3xl shadow-xl flex items-center justify-center mx-auto rotate-3">
                  <Store size={85} className="text-emerald-700 dark:text-emerald-400"/>
                </div>
                <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 max-w-xs mx-auto">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Everything closer to you</p>
                  <div className="mt-4 flex justify-center">
                    <span className="bg-yellow-400 text-yellow-950 text-xs font-bold px-4 py-2 rounded-full">
                      Shop local. Shop Swift
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-900 py-16 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Explore categories
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Find what you need from nearby Vendors.</p>
            </div>
            <Link to="/categories" className="hidden sm:flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
               view all
               <ArrowRight size={18}/>
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link to="/products" key={category.name} className="group border border-gray-200 dark:border-gray-800 rounded-2xl p-5 hover:border-emerald-500 hover:shadow-lg transition-all bg-gray-50 dark:bg-gray-800">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                    <Icon size={24}/>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mt-5">{category.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{category.description}</p>
                  <div className="mt-4 flex items-center text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                    Explore
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform"/>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FeaturedProducts/>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-emerald-800 dark:bg-emerald-950 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-yellow-400 font-semibold text-sm">
              GROW YOUR BUSINESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">Take your business closer to customers</h2>
            <p className="text-emerald-100 mt-4 leading-relaxed">Join SwiftBazaar, showcase your products and reach customers in your local community</p>
          </div>
          <Link to="/register" className="shrink-0 inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-7 py-4 rounded-xl font-bold transition-colors">
           Start selling
           <ArrowRight size={19}/>
          </Link>
        </div>
      </section>
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <p className="font-bold text-emerald-700 dark:text-emerald-400">SwiftBazaar</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Commerce made closer</p>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">@ {new Date().getFullYear()} SwiftBazaar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function App(){
  return (
    <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/categories/:categoryId" element={<CategoryProduct/>}/>
        <Route path="/search" element={<SearchResults/>}/>
        <Route path="/products/:productId" element={<ProductDetails/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/forgot-password" element={<forgotPassword/>}/>
       </Routes>
    </BrowserRouter>
  );
}

export default App;