import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(() => {
        try {
            const savedTheme = localStorage.getItem("theme");
            return savedTheme ? savedTheme === "dark" : true; // Default to Catppuccin Mocha (dark)
        } catch {
            return true;
        }
    });

    useEffect(() => {
        const root = document.documentElement;
        const mode = darkMode ? "dark" : "light";
        root.classList.toggle("dark", darkMode);
        root.classList.toggle("light", !darkMode);

        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) {
            meta.setAttribute("content", mode);
        }

        try {
            localStorage.setItem("theme", mode);
        } catch {
            // Ignore storage errors in restricted environments
        }
    }, [darkMode]);

    useEffect(() => {
        const handleStorage = (e) => {
            if (e.key === "theme" && (e.newValue === "dark" || e.newValue === "light")) {
                setDarkMode(e.newValue === "dark");
            }
        };
        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    const toggleTheme = () => setDarkMode((prev) => !prev);

    return (
        <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
