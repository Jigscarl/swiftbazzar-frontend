import {Navigate, Outlet, useLocation} from "react-router-dom";
import {useAuth} from "../../context/AuthContext";
import {getRoleDashboard} from "../../utils/roleRedirect";

export default function ProtectedRoute({allowedRoles = []}){
    const {user, loading, isAuthenticated} = useAuth();
    const location = useLocation();

    if(loading){
        return (
        <div  className="min-h-screen flex items-center justify-center bg-[var(--bg-main)]">
            <div className="text-center">
                <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"/>
                <p className="mt-4 text-sm text-[var(--text-muted)]">Verifying your session</p>
            </div>
        </div>
        );
    }

    if (!isAuthenticated){
        return (
            <Navigate to="/login" replace state={{from: location}}/>
        );
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)){
        return <Navigate to={getRoleDashboard(user?.role)} replace/>;
    }

    return <Outlet/>
}
