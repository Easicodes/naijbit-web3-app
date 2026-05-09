"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type ThemeContextType = {
  dark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Default to dark mode for your fintech app
  const [dark, setDark] = useState(true);

  /**
   * Load saved theme from localStorage
   */
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");

      if (savedTheme === "light") {
        setDark(false);
      } else {
        setDark(true);
      }
    } catch (error) {
      console.error("Theme load error:", error);
    }
  }, []);

  /**
   * Apply theme to <html> and save to localStorage
   */
  useEffect(() => {
    try {
      const root = document.documentElement;

      if (dark) {
        root.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        root.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    } catch (error) {
      console.error("Theme apply error:", error);
    }
  }, [dark]);

  /**
   * Toggle between light and dark mode
   */
  const toggleTheme = () => {
    setDark((prev) => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        dark,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("ThemeProvider missing");
  }

  return context;
}