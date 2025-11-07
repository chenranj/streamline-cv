"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // 图标渲染
  const getIcon = () => {
    if (theme === "light") {
      // Sun icon
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="11" cy="11" r="5" fill="#fbbf24" />
          <g stroke="#fbbf24" strokeWidth="1.5">
            <line x1="11" y1="2" x2="11" y2="5" />
            <line x1="11" y1="17" x2="11" y2="20" />
            <line x1="2" y1="11" x2="5" y2="11" />
            <line x1="17" y1="11" x2="20" y2="11" />
            <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
            <line x1="14.2" y1="14.2" x2="16.4" y2="16.4" />
            <line x1="5.6" y1="16.4" x2="7.8" y2="14.2" />
            <line x1="14.2" y1="7.8" x2="16.4" y2="5.6" />
          </g>
        </svg>
      );
    }
    if (theme === "dark") {
      // Moon icon, auto color for dark mode
      // 直接用 Tailwind dark class 控制 SVG fill
      // 标准月牙 path，居中且大小合适
      // 居中月牙，无多余背景
      // 经典月牙 path
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 11c0 2.76-2.24 5-5 5a5 5 0 1 1 0-10c.34 0 .67.03 1 .09A7 7 0 1 0 16 11z"
            className="fill-[#334155] dark:fill-[#fbbf24]"
          />
        </svg>
      );
    }
    // system
    // Display/monitor icon
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="5" width="16" height="10" rx="2" fill="#a3a3a3" />
        <rect x="7" y="16" width="8" height="2" rx="1" fill="#a3a3a3" />
        <rect x="9" y="18" width="4" height="1" rx="0.5" fill="#a3a3a3" />
      </svg>
    );
  };

  // 切换模式
  const nextTheme = () => {
    if (theme === "light") return setTheme("dark");
    if (theme === "dark") return setTheme("system");
    return setTheme("light");
  };

  return (
    <button
      className="w-8 h-8 flex items-center justify-center rounded-full bg-white/70 dark:bg-neutral-800/70 hover:bg-blue-100 dark:hover:bg-blue-900 shadow-sm hover:shadow-lg transition-transform duration-150 hover:scale-110 border-none"
      onClick={nextTheme}
      title={`Switch theme (current: ${theme})`}
      type="button"
    >
      <span className="flex items-center justify-center w-[22px] h-[22px]">
        {getIcon()}
      </span>
    </button>
  );
};

export default ThemeSwitch;
