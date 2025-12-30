import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "light" | "dark" | "high-contrast";
type FontSize = "small" | "medium" | "large";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem("gov-portal-theme");
    return (stored as Theme) || "light";
  });

  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    const stored = localStorage.getItem("gov-portal-font-size");
    return (stored as FontSize) || "medium";
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    const stored = localStorage.getItem("gov-portal-reduced-motion");
    return stored === "true" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark", "high-contrast");
    root.classList.add(theme);
    localStorage.setItem("gov-portal-theme", theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("font-small", "font-medium", "font-large");
    root.classList.add(`font-${fontSize}`);
    
    const sizes = { small: "14px", medium: "16px", large: "18px" };
    root.style.fontSize = sizes[fontSize];
    localStorage.setItem("gov-portal-font-size", fontSize);
  }, [fontSize]);

  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.classList.add("reduce-motion");
    } else {
      root.classList.remove("reduce-motion");
    }
    localStorage.setItem("gov-portal-reduced-motion", String(reducedMotion));
  }, [reducedMotion]);

  const setTheme = (newTheme: Theme) => setThemeState(newTheme);
  const setFontSize = (size: FontSize) => setFontSizeState(size);
  const toggleReducedMotion = () => setReducedMotion(!reducedMotion);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, fontSize, setFontSize, reducedMotion, toggleReducedMotion }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
