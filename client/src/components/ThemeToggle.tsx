import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { audioSystem } from "@/lib/audio";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Default to dark mode if not set
    const isDarkGlobal = document.documentElement.classList.contains("dark");
    setIsDark(isDarkGlobal);
  }, []);

  const toggleTheme = () => {
    audioSystem.playThud();
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-card/80 backdrop-blur-md border border-border text-foreground hover:text-primary transition-colors shadow-lg hover:shadow-primary/20"
      aria-label="Toggle Theme"
    >
      {isDark ? <Moon size={24} className="text-primary" /> : <Sun size={24} />}
    </motion.button>
  );
}
