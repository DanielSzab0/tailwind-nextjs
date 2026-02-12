"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const isSystemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    setIsDark(
      document.documentElement.classList.contains("dark") || isSystemDark,
    );
    if (isSystemDark) {
      document.documentElement.classList.toggle("dark");
    }
  }, []);

  function toggleTheme() {
    document.documentElement.classList.toggle("dark");
    setIsDark((prev) => !prev);
  }

  return (
    <button onClick={toggleTheme} className="btn border-daniel">
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
