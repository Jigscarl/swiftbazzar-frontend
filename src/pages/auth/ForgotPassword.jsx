import { useState } from "react";
import {Link} from "react-router-dom";
import { ArrowLeft, Mail, Send, Loader2,CheckCircle } from "lucide-react";
import ThemeToggle from "../../components/common/ThemeToggle";
import authService from "../../services/authService";

export default function forgotPassword(){
    const [email, setEmail] = useState("");
    const [loading, setLOading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess(false);

        if(!email.trim()){
            setError("Please enter your email address.");
            return;
        }
        try {
            setLOading(true);
            await authService.forgotPassword(email.trim());
            setSuccess(true);
        } catch (err){
            setError(err.response?.data?.message || "Unable to process your request right now. Please try again.");
        } finally{
            setLOading(false)
        }
    };

    return (
        <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
            <header className="flex items-center justify-between px-5 sm:px-8 py-5">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                 <span className="text-emerald-700 dark:text-emerald-400">Swift</span>
                 <span className="text-yellow-500">Bazaar</span>
                </Link>
                <ThemeToggle/>
            </header>
            <main className="flex-1 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-md">
                    <Link to="/login" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-emerald-600 mb-5">
                      <ArrowLeft size={16}/>
                      Back to login
                    </Link>

                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-sm">
                        <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mb-5">
                            <Mail size={23} className="text-emerald-700 dark:text-emerald-400"/>
                        </div>
                        <h1 className="text-2xl font-bold">Forgot your password?</h1>
                        <p className="text-sm text-[var(--text-muted)] mt-2">Enter your email and we'll send you instructions to reset your password</p>
                        {error && (
                           <div className="mt-5 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm">
                            {error}
                           </div>

                        )}

                        {success && (
                            <div className="mt-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-red-900">
                                <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-400">
                                    <CheckCircle size={18} className="shrink-0 mt-0.5"/>
                                    <p className="text-sm">
                                        If an account exists for this email password reset instructions will be sent.Please check your inbox and spam folder.
                                    </p>
                                </div>
                            </div>
                        )}
                        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                                    Email address
                                </label>
                                <input id="email" type="email" value={email} onChange={(e) => {
                                    setEmail(e.target.value);
                                    setError("");
                                    setSuccess(false);
                                }} autoComplete="email" required className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-main)] outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" placeholder="newtsofts@example.com"/>
                            </div>
                            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold transition-colors">
                                {loading ? (
                                    <>
                                     <Loader2 size={18} className="animate-spin"/>
                                     sending request...
                                    </>
                                ): (
                                    <>
                                    <Send size={18}/>
                                    Send reset instructions
                                    </>
                                )}
                            </button>
                        </form>
                        <p className="text-sm text-center text-[var(--text-muted)] mt-6">Remember your password?{" "}</p>
                        <Link to="/login" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
                          Sign in
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}