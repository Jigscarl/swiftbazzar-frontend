import {Sun ,Moon} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle(){
    const {theme, toggleTheme} = useTheme();

    return (
        <button onClick={toggleTheme} aria-label= {
            theme === "light" ? "Switch to dark mode" : "Switch to light mode "
        } className="flex-items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-emerald-50 transition-colors dark:border-gray-700 dark:bg-gray-800 dark:text-yellow-400 dark:hover:bg-gray-700">
            {theme === "light" ? (<Moon size={20}/>) : (<Sun size={20}/>)}
        </button>
    )
}
