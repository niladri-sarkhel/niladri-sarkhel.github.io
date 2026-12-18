import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

const MODE_SEGMENT = {
    NORMAL: "bg-ctp-mauve text-ctp-base dark:text-ctp-crust",
    FZF: "bg-ctp-peach text-ctp-base dark:text-ctp-crust",
    PDF: "bg-ctp-green text-ctp-base dark:text-ctp-crust",
};

export const StatusLine = ({ activeSection = "home", mode = "NORMAL" }) => {
    const { darkMode } = useTheme();
    const [scrollPercent, setScrollPercent] = useState(0);

    useEffect(() => {
        const update = () => {
            const scrollTop = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (maxScroll <= 0) {
                setScrollPercent(0);
                return;
            }
            setScrollPercent(Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100))));
        };

        window.addEventListener("scroll", update, { passive: true });
        update();
        return () => window.removeEventListener("scroll", update);
    }, []);

    const posLabel =
        scrollPercent === 0 ? "TOP" : scrollPercent >= 99 ? "BOT" : `${scrollPercent}%`;

    const modeClass = MODE_SEGMENT[mode] ?? MODE_SEGMENT.NORMAL;

    return (
        <div
            role="status"
            aria-label="Terminal status line"
            className="fixed bottom-0 left-0 right-0 z-40 h-7 bg-ctp-mantle/95 backdrop-blur-md border-t border-ctp-surface1 font-mono text-[11px] select-none"
        >
            <div className="max-w-6xl mx-auto h-full flex items-center justify-between">
                {/* Left Lualine Segments */}
                <div className="flex items-center h-full min-w-0">
                    <span className={`h-full px-2.5 flex items-center font-extrabold tracking-wider ${modeClass}`}>
                        {mode}
                    </span>
                    <span className="h-full px-2.5 bg-ctp-surface0 text-ctp-lavender flex items-center gap-1 border-r border-ctp-surface1">
                        <span className="text-ctp-pink">git:</span>main
                    </span>
                    <span className="h-full px-2.5 text-ctp-text flex items-center truncate">
                        ~/{activeSection}
                    </span>
                </div>

                {/* Center Keybinding Hints */}
                <div className="hidden md:flex items-center gap-3 text-[10px] text-ctp-subtext0">
                    <span>
                        <kbd className="text-ctp-mauve font-bold">1-5</kbd> jump
                    </span>
                    <span>
                        <kbd className="text-ctp-mauve font-bold">j/k</kbd> scroll
                    </span>
                    <span>
                        <kbd className="text-ctp-mauve font-bold">/</kbd> fzf
                    </span>
                    <span>
                        <kbd className="text-ctp-mauve font-bold">t</kbd> theme
                    </span>
                    <span>
                        <kbd className="text-ctp-mauve font-bold">r</kbd> cv
                    </span>
                </div>

                {/* Right Lualine Segments */}
                <div className="flex items-center h-full shrink-0">
                    <span className="hidden sm:flex h-full px-2.5 text-ctp-subtext0 items-center border-l border-ctp-surface0">
                        utf-8
                    </span>
                    <span className="h-full px-2.5 bg-ctp-surface0 text-ctp-teal flex items-center border-l border-ctp-surface1">
                        ctp:{darkMode ? "mocha" : "latte"}
                    </span>
                    <span className={`h-full px-2.5 flex items-center font-bold min-w-[3.2rem] justify-center ${modeClass}`}>
                        {posLabel}
                    </span>
                </div>
            </div>
        </div>
    );
};
