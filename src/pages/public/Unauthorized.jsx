import {Link} from "react-router-dom";
import {ShieldAlert, ArrowLeft} from "lucide-react";

export default function Unauthorized(){
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-main)] px-4">
        <div className="w-20 h-20 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-6">
            <ShieldAlert size={40}/>
        </div>
        <h1 className="text-3xl font-bold text-[var(--text-main)]">Access Denied</h1>
        <p className="text-[var(--text-muted)] mt-3">
            You don't have permission to access this page. Please contact support if you believe this is an error.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 mt-7 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-lg font-medium">
            <ArrowLeft size={18}/>
            Return to marketplace
        </Link>
    </div>
  );
}