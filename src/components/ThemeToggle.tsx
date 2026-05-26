"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
 const { theme, setTheme } = useTheme();

 return (
   <button
     aria-label="Toggle Theme"
     onClick={() =>
       setTheme(theme === "dark" ? "light" : "dark")
     }
     className="rounded-md border border-[var(--border)] p-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
   >
     {theme === "dark" ? (
       <Sun className="h-4 w-4" />
     ) : (
       <Moon className="h-4 w-4" />
     )}
   </button>
 );
}
