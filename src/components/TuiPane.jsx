const ACCENT_STYLES = {
    mauve: {
        border: "border-ctp-surface1 hover:border-ctp-mauve/70",
        activeBorder: "border-ctp-mauve",
        title: "text-ctp-mauve",
    },
    lavender: {
        border: "border-ctp-surface1 hover:border-ctp-lavender/70",
        activeBorder: "border-ctp-lavender",
        title: "text-ctp-lavender",
    },
    sapphire: {
        border: "border-ctp-surface1 hover:border-ctp-sapphire/70",
        activeBorder: "border-ctp-sapphire",
        title: "text-ctp-sapphire",
    },
    teal: {
        border: "border-ctp-surface1 hover:border-ctp-teal/70",
        activeBorder: "border-ctp-teal",
        title: "text-ctp-teal",
    },
    green: {
        border: "border-ctp-surface1 hover:border-ctp-green/70",
        activeBorder: "border-ctp-green",
        title: "text-ctp-green",
    },
    peach: {
        border: "border-ctp-surface1 hover:border-ctp-peach/70",
        activeBorder: "border-ctp-peach",
        title: "text-ctp-peach",
    },
    yellow: {
        border: "border-ctp-surface1 hover:border-ctp-yellow/70",
        activeBorder: "border-ctp-yellow",
        title: "text-ctp-yellow",
    },
    pink: {
        border: "border-ctp-surface1 hover:border-ctp-pink/70",
        activeBorder: "border-ctp-pink",
        title: "text-ctp-pink",
    },
    surface: {
        border: "border-ctp-surface1",
        activeBorder: "border-ctp-mauve",
        title: "text-ctp-subtext1",
    },
};

export const TuiPane = ({
    title,
    rightLabel,
    accent = "mauve",
    active = false,
    bg = "bg-ctp-mantle/90",
    labelBg = "bg-ctp-base",
    className = "",
    children,
}) => {
    const palette = ACCENT_STYLES[accent] ?? ACCENT_STYLES.mauve;
    const borderCls = active ? palette.activeBorder : palette.border;

    return (
        <div
            className={`relative border rounded-md ${borderCls} ${bg} transition-colors duration-150 ${className}`}
        >
            {title && (
                <div
                    className={`absolute -top-2.5 left-3 px-1.5 ${labelBg} ${palette.title} text-[11px] font-bold tracking-tight flex items-center gap-1.5 leading-tight select-none max-w-[calc(100%-6rem)] truncate`}
                >
                    {title}
                </div>
            )}
            {rightLabel && (
                <div
                    className={`absolute -top-2.5 right-3 px-1.5 ${labelBg} text-[10px] text-ctp-subtext0 leading-tight select-none`}
                >
                    {rightLabel}
                </div>
            )}
            {children}
        </div>
    );
};
