import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();
export function ThemeProvider({children}){
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("swiftbazaar-theme") || "light";

    });

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            theme  === "dark"
        );
        localStorage.setItem("swiftbazaar-theme", theme);
    }, [theme]);

    const toggleTheme = () =>{
        setTheme((current) => current === "light" ? "dark" : "light");
    };

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>{children}</ThemeContext.Provider>
    );
}

export function useTheme(){
    return useContext(ThemeContext);
}