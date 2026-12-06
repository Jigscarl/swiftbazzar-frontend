import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import CustomerDashboard from "./pages/customer/CustomerDashboard";

//public pages
import Home from "./pages/public/Home";
import SearchResults from "./pages/public/SearchResults";
import CategoryProducts from "./pages/public/CategoryProduct";
import ProductDetails from "./pages/public/ProductDetails";
import Unauthorized from "./pages/public/Unauthorized";

//Authentication pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

//customer pages
import Cart from "./pages/customer/Cart";

//Authentication protection
import ProtectedRoute from "./components/auth/ProctectedRoute";


function PublicLayout({children}){
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)]">
      <Navbar/>

      <main className="flex-1">
        {children}
      </main>

      <Footer/>
    </div>
  );
}


function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/search" element={<PublicLayout><SearchResults /></PublicLayout>} />
        <Route path="/category/:id" element={<PublicLayout><CategoryProducts /></PublicLayout>} />
        <Route path="/product/:id" element={<PublicLayout><ProductDetails /></PublicLayout>} />
        <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
        <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />
        <Route path="/forgot-password" element={<PublicLayout><ForgotPassword /></PublicLayout>} />
        <Route element={<ProtectedRoute allowedRoles={["Customer"]}/>}>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/customer/dashboard" element={<CustomerDashboard/>}/>
        </Route>
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;