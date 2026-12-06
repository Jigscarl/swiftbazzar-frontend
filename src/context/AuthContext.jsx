import {createContext, useContext, useEffect, useState,useCallback} from "react";
import authService from "../services/authService";


const AuthContext = createContext(null);

export function AuthProvider ({children}){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = useCallback(async () => {
        try {
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
            return currentUser;
        } catch (error){
            setUser(null);
            return null;
        }
    }, []);

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                await refreshUser();
            } finally {setLoading(false);}
    }; initializeAuth(); }, [refreshUser]);

    const Login = async (credentials) => {
        await authService.login(credentials);
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
        return currentUser;
    };

    const logout = async () => {
        try {
            await authService.logout();
        } finally {
            setUser(null);
        }
    };

    const isAuthenticated = Boolean(user);
    const value = {user, loading, isAuthenticated, login: Login, logout, refreshUser};

    return (
        <AuthContext.Provider value = {value}>
            {children}
        </AuthContext.Provider>
    );

}

export function useAuth() {
    const context = useContext(AuthContext);
    if(!context){
        throw new Error ("useAuth must be used inside an AuthProvider");
    }
    return context;
}