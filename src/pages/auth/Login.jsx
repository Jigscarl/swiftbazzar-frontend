import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {Eye, EyeOff, Login, Loader2, ArrowLeft} from "lucide-react";
import ThemeToggle from "../../components/common/ThemeToggle";
import authService from "../../services/authService";

export default function Login(){
   const navigate = useNavigate();
   const [form, setForm] =useState({email: "", password: ""});
   const [showPassword, setShowPassword] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   
   const handleChange = (e) =>{
    const {name, value} = e.target;
    setForm((prev) =>({
        ...prev,
        [name] : value,
    }));
    setError("");
   };

   const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if(!form.email.trim() || !form.password){
        setError("Please enter both your email and password.");
        return;
    }
    try {
        setLoading(true);
        await authService.login({
            email: form.email.trim(),
            password: form.password,
        });
        navigate("/", {replace: true});
    } catch (err){
        setError(
            err.response?.data?.message || "Invalid email or password. Please try again."
        );
    } finally {
        setLoading(false);
    }
   };

   return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
        <header className="flex items-center justify-between px-5 sm:px-8 py-5">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
               <span className="text-emerald-700 dark:text-emerald-400">
                  Swift
                </span>
                <span className="text-yelllow-500 ">Bazaar</span>
            </Link>
            <ThemeToggle/>
        </header>
        <main className="flex-1 flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-md">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-emerald-600 mb-5">
                 <ArrowLeft size={16}/>
                 Back to marketplace
                </Link>
                <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-sm">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mb-5">
                        <Login size={23} className="text-emerald-700 dark:text-emerald-400"/>
                    </div>
                    <h1 className="text-2xl font-bold">Welcome back</h1>
                    <p className="text-sm text-[var(--text-muted)] mt-2">
                        Sign in to your SwiftBazaar account.
                    </p>
                    {error && (
                        <div className="mt-5 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                       <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                            Email address
                        </label>
                        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-main)] outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" placeholder="newtsofts@example.com"/>

                       </div>
                       <div>
                        <div className="flex-items-center justify-between mb-1.5">
                            <label htmlFor="password" className="text-sm font-medium">Password</label>
                            <Link to="/forgot-password" className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline">
                             Forgot password
                            </Link>
                        </div>
                        <div className="relative">
                            <input id="password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} autoComplete="current-password" required
                            className="w-full px-4 py-3 pr-12 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-main)] outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" placeholder="Enter your password"/>
                            <button type="button" onClick={() => setShowPassword((prev) => !prev)} aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-emerald-600">
                                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                            </button>
                        </div>
                       </div>
                       <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold transition-colors">
                        {loading ? (
                            <>
                             <Loader2 size={18} className="animate-spin"/>
                             signing in...
                            </>
                        ): (
                            <>
                             <Login size={18}/>
                             Sign in
                            </>
                        )}
                       </button>
                    </form>
                    <p className="text-sm text-center text-[var(--text-muted)] mt-6">
                        Don`t have an account?{" "}
                        <Link to="/register" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
                         Create one
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    </div>
   );
}