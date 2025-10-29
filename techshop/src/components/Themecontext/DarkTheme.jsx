import { createContext, useEffect, useState } from "react";

export const DarkTheme = createContext({
    darkMode: false,
    setDarkMode: () => {}
});

export const DarkModeProvider = ({ children }) => {
    // Load dark mode preference from localStorage (default: false)
    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window === "undefined" || !window.localStorage) {
            return false;
        }
        try {
            const saved = localStorage.getItem("darkMode");
            return saved ? JSON.parse(saved) : false;
        } catch {
            return false;
        }
    });

    useEffect(() => {
        if (typeof document === "undefined") return;
        document.body.classList.toggle("dark-mode", darkMode);
        try {
            localStorage.setItem("darkMode", JSON.stringify(darkMode));
        } catch {}
    }, [darkMode]);

    return (
        <DarkTheme.Provider value={{ darkMode, setDarkMode }}>
            {children}
        </DarkTheme.Provider>
    );
};