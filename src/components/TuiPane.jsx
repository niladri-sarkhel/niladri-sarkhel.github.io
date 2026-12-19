const TITLE_COLORS = {
    mauve: "text-ctp-mauve",
    lavender: "text-ctp-lavender",
    sapphire: "text-ctp-sapphire",
    teal: "text-ctp-teal",
    green: "text-ctp-green",
    peach: "text-ctp-peach",
    yellow: "text-ctp-yellow",
    pink: "text-ctp-pink",
    surface: "text-ctp-subtext1",
};

export const TuiPane = ({
    title,
    rightLabel,
    accent = "mauve",
    bg = "bg-ctp-mantle/85",
    labelBg = "bg-ctp-base",
    className = "",
    children,
}) => {
    const titleColor = TITLE_COLORS[accent] ?? TITLE_COLORS.mauve;

    return (
        <div
            className={`relative border border-ctp-surface0 hover:border-ctp-surface1 rounded-md ${bg} transition-colors duration-200 ${className}`}
        >
            {title && (
                <div
                    className={`absolute -top-2.5 left-3 px-1.5 ${labelBg} ${titleColor} text-xs font-bold tracking-tight flex items-center gap-1.5 leading-tight select-none max-w-[calc(100%-6rem)] truncate`}
                >
                    {title}
                </div>
            )}
            {rightLabel && (
                <div
                    className={`absolute -top-2.5 right-3 px-1.5 ${labelBg} text-[11px] text-ctp-subtext0 leading-tight select-none`}
                >
                    {rightLabel}
                </div>
            )}
            {children}
        </div>
    );
};

export const SectionHeader = ({ ascii }) => {
    if (!ascii) return null;

    return (
        <div className="shrink-0 select-none w-full overflow-x-auto no-scrollbar pt-1 pb-2 flex justify-center">
            <pre
                aria-hidden="true"
                className="ascii-banner-text font-mono font-bold whitespace-pre leading-[1.12] tracking-normal text-[clamp(0.38rem,1.25vw,0.88rem)]"
            >
                {ascii}
            </pre>
        </div>
    );
};
