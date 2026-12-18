import { useTheme } from "../context/ThemeContext";

export const AuroraBackground = () => {
    const { darkMode } = useTheme();

    return (
        <div
            className="fixed inset-0 pointer-events-none overflow-hidden z-0"
            aria-hidden="true"
        >
            {/* Subtle Catppuccin Ambient Vignette */}
            <div
                className={`absolute inset-0 transition-opacity duration-500 ${darkMode ? "opacity-45" : "opacity-25"}`}
                style={{
                    background:
                        "radial-gradient(60rem 40rem at 15% 10%, color-mix(in oklab, var(--ctp-mauve) 18%, transparent), transparent 65%), radial-gradient(50rem 35rem at 85% 30%, color-mix(in oklab, var(--ctp-lavender) 15%, transparent), transparent 65%), radial-gradient(50rem 35rem at 50% 90%, color-mix(in oklab, var(--ctp-teal) 12%, transparent), transparent 65%)",
                }}
            />

            {/* Crisp Terminal Cell Grid */}
            <div
                className={`absolute inset-0 ${darkMode ? "bg-grid-pattern-dark" : "bg-grid-pattern-light"} transition-colors duration-200`}
            />

            {/* Subtle Scanline Overlay (Dark Mode) */}
            {darkMode && <div className="absolute inset-0 bg-tui-scanlines opacity-60" />}
        </div>
    );
};
