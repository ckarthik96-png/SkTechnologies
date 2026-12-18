"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("skyeagle-theme");
    const initial: "dark" | "light" = saved === "light" ? "light" : "dark";
    setTheme(initial);
    applyTheme(initial);
    setMounted(true);
  }, []);

  const applyTheme = (next: "dark" | "light") => {
    const root = document.documentElement;
    if (next === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
      root.setAttribute("data-theme", "light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    }
  };

  const toggleTheme = () => {
    const next: "dark" | "light" = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("skyeagle-theme", next);
    applyTheme(next);
  };

  const isLight = mounted && theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className="theme-toggle-btn inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/15 bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold tracking-wide transition-all duration-300 cursor-pointer shrink-0"
    >
      {isLight ? (
        <>
          <Moon className="w-3.5 h-3.5 text-slate-800" />
          <span className="hidden sm:inline">Dark</span>
        </>
      ) : (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">Light</span>
        </>
      )}
    </button>
  );
}
