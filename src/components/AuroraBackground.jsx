export const AuroraBackground = () => {
    return (
        <div
            className="fixed inset-0 pointer-events-none overflow-hidden z-0"
            aria-hidden="true"
        >
            {/* Subtle Slowly Drifting Catppuccin Mocha Ambient Vignette */}
            <div
                className="absolute -inset-6 opacity-40 animate-ambient-drift"
                style={{
                    background:
                        "radial-gradient(58rem 38rem at 18% 12%, color-mix(in oklab, var(--ctp-mauve) 16%, transparent), transparent 65%), radial-gradient(48rem 34rem at 82% 28%, color-mix(in oklab, var(--ctp-lavender) 14%, transparent), transparent 65%), radial-gradient(50rem 36rem at 50% 88%, color-mix(in oklab, var(--ctp-teal) 11%, transparent), transparent 65%)",
                }}
            />

            {/* Crisp TUI Cell Grid */}
            <div className="absolute inset-0 bg-grid-pattern-dark" />
        </div>
    );
};
