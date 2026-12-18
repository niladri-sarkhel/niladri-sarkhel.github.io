import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { DarkMode, LightMode, Search, Description } from "@mui/icons-material";
import { ProgressBar } from "./ProgressBar";

const NAV_LINKS = [
    { key: "1", id: "home", label: "/home" },
    { key: "2", id: "about", label: "/about" },
    { key: "3", id: "projects", label: "/projects" },
    { key: "4", id: "skills", label: "/skills" },
    { key: "5", id: "education", label: "/education" },
];

const MODE_BADGES = {
    NORMAL: "bg-ctp-mauve text-ctp-base dark:text-ctp-crust",
    FZF: "bg-ctp-peach text-ctp-base dark:text-ctp-crust",
    PDF: "bg-ctp-green text-ctp-base dark:text-ctp-crust",
};

export const Navbar = ({
    activeSection = "home",
    mode = "NORMAL",
    onOpenCommandPalette,
    onOpenCv,
}) => {
    const { darkMode, toggleTheme } = useTheme();
    const [isFlipping, setIsFlipping] = useState(false);

    const handleThemeToggle = () => {
        setIsFlipping(true);
        toggleTheme();
        setTimeout(() => setIsFlipping(false), 350);
    };

    const modeClass = MODE_BADGES[mode] ?? MODE_BADGES.NORMAL;

    return (
        <header className="fixed top-0 left-0 right-0 z-40 w-full backdrop-blur-md bg-ctp-mantle/95 border-b border-ctp-surface1 transition-colors">
            <div className="max-w-6xl mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2 sm:gap-4 font-mono">
                {/* Left: Vim Mode Indicator + Terminal Prompt */}
                <a href="#home" className="flex items-center gap-2 shrink-0 group">
                    <span
                        className={`px-1.5 py-0.5 rounded-xs text-[10px] font-extrabold tracking-wider uppercase ${modeClass}`}
                    >
                        {mode}
                    </span>
                    <span className="font-bold text-xs text-ctp-text tracking-tight group-hover:text-ctp-mauve transition-colors">
                        <span className="text-ctp-green">niladri</span>
                        <span className="text-ctp-subtext0">@</span>
                        <span className="text-ctp-lavender">arch</span>
                        <span className="hidden sm:inline text-ctp-subtext0">:</span>
                        <span className="hidden sm:inline text-ctp-mauve">~/{activeSection}</span>
                    </span>
                </a>

                {/* Center: fzf Trigger Bar */}
                <div className="flex-1 max-w-xs sm:max-w-sm mx-auto">
                    <button
                        type="button"
                        onClick={onOpenCommandPalette}
                        className="w-full flex items-center gap-2 bg-ctp-crust border border-ctp-surface0 hover:border-ctp-mauve text-ctp-subtext0 px-2.5 py-1 rounded-sm text-xs transition-colors group cursor-pointer"
                        aria-label="Open fzf fuzzy finder"
                    >
                        <span className="text-ctp-mauve font-bold">❯</span>
                        <Search className="!text-sm text-ctp-subtext0 group-hover:text-ctp-mauve transition-colors" />
                        <span className="truncate text-[11px]">fzf --jump</span>
                        <span className="hidden md:inline-flex items-center gap-1 ml-auto">
                            <kbd className="bg-ctp-surface0 px-1 py-0.5 rounded-xs text-[10px] text-ctp-subtext1">
                                /
                            </kbd>
                            <kbd className="bg-ctp-surface0 px-1 py-0.5 rounded-xs text-[10px] text-ctp-subtext1">
                                ^K
                            </kbd>
                        </span>
                    </button>
                </div>

                {/* Right: Bufferline Tabs, Resume & Flavor Switch */}
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 text-[11px]">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`px-2 py-1 rounded-xs border transition-colors ${isActive
                                        ? "bg-ctp-surface0 border-ctp-mauve text-ctp-mauve font-bold"
                                        : "border-transparent text-ctp-subtext0 hover:text-ctp-text hover:bg-ctp-surface0/50"
                                        }`}
                                >
                                    <span className={isActive ? "text-ctp-pink mr-1" : "text-ctp-overlay1 mr-1"}>
                                        {link.key}:
                                    </span>
                                    {link.label}
                                </a>
                            );
                        })}
                    </nav>

                    {/* Resume Buffer Chip */}
                    <button
                        type="button"
                        onClick={onOpenCv}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-xs bg-ctp-green/15 hover:bg-ctp-green/25 text-ctp-text dark:text-ctp-green border border-ctp-green/40 transition-colors cursor-pointer"
                        title="Open Resume (shortcut: r)"
                    >
                        <Description className="!text-xs text-ctp-green" />
                        <span className="hidden sm:inline">cv.pdf</span>
                        <span className="sm:hidden">cv</span>
                    </button>

                    {/* Mocha / Latte Flavor Toggle */}
                    <button
                        type="button"
                        onClick={handleThemeToggle}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-xs border border-ctp-surface1 bg-ctp-crust text-[11px] text-ctp-text hover:border-ctp-mauve transition-colors cursor-pointer"
                        title={darkMode ? "Switch to Catppuccin Latte (shortcut: t)" : "Switch to Catppuccin Mocha (shortcut: t)"}
                        aria-label={darkMode ? "Switch to Catppuccin Latte (light theme)" : "Switch to Catppuccin Mocha (dark theme)"}
                    >
                        <span className={isFlipping ? "animate-flip inline-flex" : "inline-flex"}>
                            {darkMode ? (
                                <LightMode className="!text-xs text-ctp-yellow" />
                            ) : (
                                <DarkMode className="!text-xs text-ctp-mauve" />
                            )}
                        </span>
                        <span className="hidden xl:inline text-ctp-subtext1">
                            {darkMode ? "mocha" : "latte"}
                        </span>
                    </button>
                </div>
            </div>

            <ProgressBar />
        </header>
    );
};
