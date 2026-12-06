import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {Eye, EyeOff,UserPlus,ArrowLeft,Loader2,} from "lucide-react";
import ThemeToggle from "../../components/common/ThemeToggle";
import authService from "../../services/authService";

export default function Register(){
    const navigate = useNavigate();
    const[form, setForm] = useState({firstName: "", lastName: "", email: "", phoneNumber: "", password: "", confirmPassword: ""});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm((prev) => ({
            ...prev,
            [name] : value,
        }));
        setErrors((prev) => ({
            ...prev,
            [name] : "",
        }));
        setServerError("");
    };
    const  validateForm = () =>{
        const newErrors = {};

        if(!form.firstName.trim()){
            newErrors.firstName = "First name is required.";
        }
        if (!form.lastName.trim()){
            newErrors.lastName = "Last name is required.";
        }

        if(!form.email.trim()){
            newErrors.email = "Email is required.";
        } else if  (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)){
            newErrors.email = "Enter a valid email address.";
        }

        if(!form.phoneNumber.trim()){
            newErrors.phoneNumber = "Phone number is required."
        } else if (!/^\+?[0-9\s-]{9,15}$/.test(form.phoneNumber.trim())){
            newErrors.phoneNumber = "Enter a valid phone number.";
        }

        if(!form.password){
            newErrors.password = "Password is required.";
        } else if (form.password.length < 8){
            newErrors.password= "Password must be atleast 8 characters.";
        }

        if(form.confirmPassword !== form.password){
            newErrors.confirmPassword = "Passwords do not match.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError("");
        if(!validateForm()) return;

        try {
            setLoading(true);
            const payload = {
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                email: form.email.trim(),
                phoneNumber: form.phoneNumber.trim(),
                password: form.password,
            };
            await authService.register(payload);
            navigate ("/login", {replace: true,});
        } catch (err){
            setServerError(err.response?.data?.message || "Registration failed. Please try again.");
        } finally{
            setLoading(false)
        }
    };

    const inputClass = (field) => `w-full px-4 py-3 rounded-xl border bg-[var(--bg-main)] text-[var(--text-main)] outline-none transition-alll ${errors[field] ? 
        "border-red-500 focus:ring-2 focus:ring-red-500/20" : "border-[var(--border-color)] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
    }`;

    return (
        <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
            <header className="flex items-center justify-between px-5 sm:px-8 py-5">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                 <span className="text-emerald-700 dark:text-emerald-400">Swift</span>
                 <span className="text-yellow-500">Bazaar</span>
                </Link>
            </header>
            <main className="flex-1 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-lg">
                    <Link to="/" className="inline-flex items-centergap-2 text-sm text-[var(--text-muted)] hover:text-emerald-600 mb-5">
                    <ArrowLeft size={16}/>
                    Back to marketplace
                    </Link>
                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-sm">
                        <UserPlus size={23} className="text-emerald-700 dark:text-emerald-400"/>
                    </div>
                    <h1 className="text-2xl font-bold">Create your account</h1>
                    <p className="text-[var(--text-muted)] text-sm mt-2">Join SwiftBazaar and shop closer to home. </p>

                    {serverError && (
                        <div  className="mt-5 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm">
                            {serverError}
                        </div>
                    )}

                    <form onSubmit  = {handleSubmit} className="mt-6 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium mb-1.5">First name</label>
                                <input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} autoComplete="given-name" className={inputClass("firstName")} placeholder= "First name"/>
                                {errors.firstName && (
                                    <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                                )}
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium mb-1.5">Last name</label>
                                <input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} autoComplete="family-name" className={inputClass("lastName")} placeholder="Last name"/>
                                {errors.lastName && (
                                    <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                                )}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                                Email address
                            </label>
                            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" className={inputClass("email")} placeholder="newtsofts@example.com"/>
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="phoneNumber" className="block text-sm font-medium mb-1.5">Phone number</label>
                            <input id="phoneNumber" name="phoneNumber" type="tel" value={form.phoneNumber} onChange={handleChange} autoComplete="tel" className={inputClass("phoneNumber")} placeholder="+254 XXX XXX XXX"/>
                            {errors.phoneNumber && (
                                <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-1.5">Password</label>
                            <div className="relative">
                                <input id="password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} autoComplete="new-password" className={`${inputClass("password")} pr-12`} placeholder="At least 8 characters"/>
                                <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-emerald-600" aria-label={showPassword ? "Hide password" : "Show password"}>
                                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1.5">Confirm password</label>
                            <div className="relative">
                                <input id="confirmPssword" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} value={form.confirmPassword} onChange={handleChange} autoComplete="new-password" className={`${inputClass("confirmPassword")} pr-12`} placeholder="Repeat your password"/>
                                <button type="button" onClick={() =>setShowConfirmPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:emerald-600" aria-label={showConfirmPassword ? "Hide password" : "Show password"}>
                                    {showConfirmPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                            )}
                        </div>
                        <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold transition-colors mt-2">
                            {loading ? (
                                <>
                                 <Loader2 size={18} className="animate-spin"/>
                                 Creating account...
                                </>
                            ) : (
                                <>
                                 <UserPlus size={18}/>
                                 Create account
                                </>
                            )}
                        </button>
                    </form>
                    <p className="text-sm text-center text-[var(--text-muted)] mt-6">
                        Already have an account? {" "}
                        <Link to="/login" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
                         Sign in
                        </Link>
                    </p>
                </div>
                <p className="text-xs text-center text-[var(--text-muted)] mt-6">
                    By creating an account, you agree to our terms of service and privacy policy
                </p>
            </main>
        </div>
    );
}