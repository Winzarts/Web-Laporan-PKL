"use client"

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [ mounted, setMounted ] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button
                aria-label="Loading theme"
                className="h-[1.2rem] w-[1.2rem] rounded--700"
            >
            </button>
        );
    }

    const isdark = theme === "dark";

    return (
        <button onClick={() => setTheme(isdark ? "light" : "dark")}
            className="p-2.5 rounded-full bg-navbar-background/95 hover:bg-secondary/10 hover:scale-105 active:scale-95 transition-all flex items-center justify-center relative"
            aria-label="Toggle Theme"
        >
            <Sun className="absolute h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/>
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"/>
        </button>
    );
}