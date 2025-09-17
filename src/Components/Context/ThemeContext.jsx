import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

const ThemeContextProvider = ({children}) => {
    const [isLightTheme, setIsLightTheme] = useState(JSON.parse(localStorage.getItem("themeToggle")) || true);
    const [lightTheme] = useState({
        priBgColor: "#f0f8ff",
        secBgColor: "#ffffff",
        shadowColor: "#e2e1e1",
        textColor: "#000000",
        accentColor: "#ffa500"
    });
    const [darkTheme] = useState({
        priBgColor: "#121212",
        secBgColor: "#1e1e1e",
        shadowColor: "#2c2c2c",
        textColor: "#e0e0e0",
        accentColor: "#ffd700"
    });

    const toggleTheme = () => {
        setIsLightTheme(!isLightTheme)
    }

    useEffect(() => {
        localStorage.setItem("themeToggle", JSON.stringify(isLightTheme))
    }, [isLightTheme])

    return ( 
        <ThemeContext.Provider value={{isLightTheme, lightTheme, darkTheme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
     );
}
 
export default ThemeContextProvider;