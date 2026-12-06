import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {Eye, EyeOff, LockKeyhole, Mail,ShoppingBag} from "lucide-react";
import ThemeToggle from "../../components/common/ThemeToggle";
import {useAuth} from "../../context/AuthContext";
import { getRoleDashboard } from "../../utils/roleRedirect";

export default function Login(){
   const navigate = useNavigate();
   const {login} = useAuth();
   const [formData, setFormData] =useState({email: "", password: ""});
   const [showPassword, setShowPassword] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   
   const handleChange = (e) =>{
    const {name, value} = e.target;
    setFormData((prev) =>({
        ...prev,
        [name] : value,
    }));
    setError("");
   };

   const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email = formData.email.trim();

    if(!email || !formData.password){
        setError("Please enter your email and password.");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)){
        setError("Please enter a valid email address.");
        return;
    }
    try {
        setLoading(true);
        const user = await login({email, password: formData.password,});

        if(!user || !user.role){
            setError(
                "Your account could not be verified. Please try again."
            );
            return;
        }
        const destination = getRoleDashboard(user.role);
        navigate(destination, {replace: true})
    } catch (err){
        const status = err.response?.status;
        if (status === 401){
            setError("Incorrect email or password.");
        } else if (status === 403){
            setError("Your account does not have permission to sign in.");
        } else {
            setError(
                err.response?.data?.message || "Unable to sign in. Please try again later."
            );
        } 
    } finally {
            setLoading(false);
        }
   };

   return (
    <div className= "min-h-screen flex items-center justify-center bg-[var(--bg-main)] px-4 py-10">
        <div className="absolute top-5 right-5">
            <ThemeToggle/>
        </div>
        <div className="w-full max-w-md">
            <Link to="/" className="flex items-center justify-center gap-2 mb-8">
              <div className="w-11 h-11 rounded-xl bg-emerald-700 flex items-center justify-center text-white">
                <ShoppingBag size={25}/>
              </div>
              <span className="text-2xl font-bold">
                <span className="text-emerald-700">Swift</span>
                <span className="text-yellow-500">Bazaar</span>
              </span>
            </Link>
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-sm p-7 sm:p-9">
                <div className="text-center mb-7">
                    <h1 className="text-2xl font-bold text-[var(--text-main)]">Welcome Back</h1>
                    <p className="text-sm text-[var(--text-muted)] mt-2">Sign in to continue shopping with SwiftBazaar</p>
                </div>
                {error && (
                    <div role="alert" className="mb-5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2 text-[var(--text-main)]">Email</label>
                        <div className="relative">
                            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="newtsofts@example.com" autoComplete="email" required
                            className="w-full rounded-lg border border-[var(--border-color)] bg-transparent py-3 pl-10 pr-4 text-[var(--text-main)] outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"/>

                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label htmlFor="password" className="text-sm font-medium text-[var(--text-main)]">Password</label>
                            <Link to="/forgot-password" className= "text-sm font-medium text-emerald-700 hover:text-emerald-800">
                                Forgot password?
                            </Link>
                        </div>
                        <div className="relative">
                            <LockKeyhole size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                            <input id="password" type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" autoComplete="current-password" required
                            className="w-full rounded-lg border border-[var(--border-color)] bg-transparent py-3 pl-10 pr-12 text-[var(--text-main)] outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"/>
                            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                                {showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}
                            </button>
                        </div>
                    </div>
                    <button type="submit" disabled={loading} className="w-full rounded-lg bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disable:cursor-not-allowed disabled:opacity-60">
                        {loading ? "Signing in..." : "Sign in"}
                    </button>
                </form>
                <div className="mt-7 text-center text-sm text-[var(--text-muted)]">Don't have an account?{" "}
                    <Link to="/register" className="font-semibold text-emerald-700 hover:underline">Create an account</Link>
                </div>
            </div>
            <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
                Commerce made easy with <span className="font-semibold text-emerald-700">Swift</span>
                <span className="font-semibold text-yellow-500">Bazaar</span>
            </p>
        </div>

    </div>
   );
}