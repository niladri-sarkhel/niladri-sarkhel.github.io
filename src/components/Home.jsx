import { Description, Search } from "@mui/icons-material";

const ASCII_FIRST_NAME = [
    "███╗   ██╗██╗██╗      █████╗ ██████╗ ██████╗ ██╗",
    "████╗  ██║██║██║     ██╔══██╗██╔══██╗██╔══██╗██║",
    "██╔██╗ ██║██║██║     ███████║██║  ██║██████╔╝██║",
    "██║╚██╗██║██║██║     ██╔══██║██║  ██║██╔══██╗██║",
    "██║ ╚████║██║███████╗██║  ██║██████╔╝██║  ██║██║",
    "╚═╝  ╚═══╝╚═╝╚══════╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝",
].join("\n");

const ASCII_LAST_NAME = [
    "███████╗ █████╗ ██████╗ ██╗  ██╗██╗  ██╗███████╗██╗",
    "██╔════╝██╔══██╗██╔══██╗██║ ██╔╝██║  ██║██╔════╝██║",
    "███████╗███████║██████╔╝█████╔╝ ███████║█████╗  ██║",
    "╚════██║██╔══██║██╔══██╗██╔═██╗ ██╔══██║██╔══╝  ██║",
    "███████║██║  ██║██║  ██║██║  ██╗██║  ██║███████╗███████╗",
    "╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚══════╝",
].join("\n");

const ASCII_ROLE = [
    "█▀▀ █ █ █   █   ▄▄ █▀ ▀█▀ ▄▀█ █▀▀ █▄▀    █   █ █▀▀ █▀▄    █▀▄ █▀▀ █ █ █▀▀ █   █▀█ █▀█ █▀▀ █▀█",
    "█▀  █▄█ █▄▄ █▄▄    ▄█  █  █▀█ █▄▄ █ █    █▄█▄█ ██▄ █▄█    █▄▀ ██▄ ▀▄▀ ██▄ █▄▄ █▄█ █▀▀ ██▄ █▀▄",
].join("\n");

const ASCII_LOCATION = [
    "██     ██ ▄▄▄▄▄  ▄▄▄▄ ▄▄▄▄▄▄   █████▄ ▄▄▄▄▄ ▄▄  ▄▄  ▄▄▄▄  ▄▄▄  ▄▄          ██ ▄▄  ▄▄ ▄▄▄▄  ▄▄  ▄▄▄  ",
    "██ ▄█▄ ██ ██▄▄  ███▄▄   ██     ██▄▄██ ██▄▄  ███▄██ ██ ▄▄ ██▀██ ██          ██ ███▄██ ██▀██ ██ ██▀██ ",
    " ▀██▀██▀  ██▄▄▄ ▄▄██▀   ██     ██▄▄█▀ ██▄▄▄ ██ ▀██ ▀███▀ ██▀██ ██▄▄▄  ▄    ██ ██ ▀██ ████▀ ██ ██▀██ ",
    "                                                                     ▀                              ",
].join("\n");

const ASCII_SWATCH_BLOCK = [
    "████╗",
    "████║",
    "████║",
    "╚═══╝",
].join("\n");

const PALETTE_SWATCHES = [
    { cssVar: "var(--ctp-rosewater)", name: "Rosewater", hex: "#f5e0dc" },
    { cssVar: "var(--ctp-flamingo)", name: "Flamingo", hex: "#f2cdcd" },
    { cssVar: "var(--ctp-pink)", name: "Pink", hex: "#f5c2e7" },
    { cssVar: "var(--ctp-mauve)", name: "Mauve", hex: "#cba6f7" },
    { cssVar: "var(--ctp-red)", name: "Red", hex: "#f38ba8" },
    { cssVar: "var(--ctp-peach)", name: "Peach", hex: "#fab387" },
    { cssVar: "var(--ctp-yellow)", name: "Yellow", hex: "#f9e2af" },
    { cssVar: "var(--ctp-green)", name: "Green", hex: "#a6e3a1" },
    { cssVar: "var(--ctp-teal)", name: "Teal", hex: "#94e2d5" },
    { cssVar: "var(--ctp-sapphire)", name: "Sapphire", hex: "#74c7ec" },
    { cssVar: "var(--ctp-blue)", name: "Blue", hex: "#89b4fa" },
    { cssVar: "var(--ctp-lavender)", name: "Lavender", hex: "#b4befe" },
];

export const Home = ({
    data,
    projectCount = 5,
    onSelectSection,
    onOpenCommandPalette,
    onOpenCv,
}) => {
    const quickNav = [
        { num: "02", index: 1, label: "/about", color: "text-ctp-mauve" },
        { num: "03", index: 2, label: "/skills", color: "text-ctp-teal" },
        { num: "04", index: 3, label: "/projects", color: "text-ctp-sapphire" },
        { num: "05", index: 4, label: "/education", color: "text-ctp-peach" },
    ];

    return (
        <section aria-label="Home" className="w-full flex-1 flex flex-col justify-between gap-5 font-mono">
            <h1 className="sr-only">
                {data.name} — {data.role}
            </h1>

            {/* Centerpiece ASCII Banner */}
            <div className="flex-1 flex flex-col items-center justify-center py-2 animate-stagger-1">
                <div
                    aria-hidden="true"
                    className="w-full overflow-x-auto no-scrollbar flex flex-col items-center gap-3 sm:gap-4"
                >
                    <pre className="ascii-banner-text font-mono font-bold whitespace-pre leading-[1.13] tracking-normal select-all text-[clamp(0.45rem,1.62vw,1.22rem)]">
                        {ASCII_FIRST_NAME}
                    </pre>
                    <pre className="ascii-banner-text font-mono font-bold whitespace-pre leading-[1.13] tracking-normal select-all text-[clamp(0.45rem,1.62vw,1.22rem)]">
                        {ASCII_LAST_NAME}
                    </pre>
                </div>

                {/* Row 1: Role in 2-Line Block ASCII Style */}
                <div
                    aria-hidden="true"
                    className="mt-6 w-full overflow-x-auto no-scrollbar flex justify-center"
                >
                    <pre className="font-mono font-semibold whitespace-pre leading-[1.15] tracking-normal text-ctp-lavender/95 select-all text-[clamp(0.38rem,1.35vw,1.02rem)]">
                        {ASCII_ROLE}
                    </pre>
                </div>

                {/* Row 2: Location in Exact ASCII Style + Matching ASCII Indian Flag */}
                <div className="mt-4 w-full overflow-x-auto no-scrollbar flex items-center justify-center gap-3">
                    <span className="sr-only">{data.location}, India</span>
                    <pre
                        aria-hidden="true"
                        className="font-mono whitespace-pre leading-[1.1] tracking-normal text-ctp-subtext1 select-all text-[clamp(0.24rem,0.72vw,0.52rem)]"
                    >
                        {ASCII_LOCATION}
                    </pre>
                    <pre
                        aria-hidden="true"
                        title="India"
                        className="font-mono whitespace-pre leading-[1.1] tracking-normal select-none shrink-0 text-[clamp(0.24rem,0.72vw,0.52rem)]"
                    >
                        <span className="text-[#ff9933]">{"█████████\n"}</span>
                        <span className="text-[#f8fafc]">{"████"}</span>
                        <span className="bg-[#f8fafc] text-[#1d4ed8]">{"●"}</span>
                        <span className="text-[#f8fafc]">{"████\n"}</span>
                        <span className="text-[#16a34a]">{"█████████\n"}</span>
                        <span>{"         "}</span>
                    </pre>
                </div>

                {/* Row 3: Catppuccin Mocha Palette in Bold Tiled ASCII Art Blocks */}
                <div
                    aria-hidden="true"
                    className="mt-7 mb-2 w-full overflow-x-auto no-scrollbar flex items-center justify-center gap-2 sm:gap-3.5 select-none"
                >
                    {PALETTE_SWATCHES.map((swatch) => (
                        <pre
                            key={swatch.name}
                            title={`${swatch.name} (${swatch.hex})`}
                            style={{ "--swatch-color": swatch.cssVar }}
                            className="ascii-swatch-tile font-mono font-bold whitespace-pre leading-[1.15] tracking-[0.03em] text-[clamp(0.52rem,1.45vw,1.25rem)] transition-transform duration-150 hover:-translate-y-1.5"
                        >
                            {ASCII_SWATCH_BLOCK}
                        </pre>
                    ))}
                </div>
            </div>

            {/* Bottom-Docked 3-Column Unified Strip */}
            <div className="mt-auto rounded-lg border border-ctp-surface0 bg-ctp-mantle/85 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ctp-surface0 overflow-hidden animate-stagger-2">
                {/* 01 / SECTIONS */}
                <div className="px-4 py-3.5 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-ctp-mauve block">
                            01 / SECTIONS
                        </span>
                        <h2 className="text-sm font-bold text-ctp-text">
                            Explore the portfolio
                        </h2>
                        <p className="text-xs text-ctp-subtext0 leading-snug">
                            Jump directly to profile, skills, {projectCount} projects, or education.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                        {quickNav.map((item) => (
                            <button
                                key={item.num}
                                type="button"
                                onClick={() => onSelectSection?.(item.index)}
                                className="flex items-center gap-1.5 px-2 py-1 rounded-sm bg-ctp-crust/70 hover:bg-ctp-surface0/80 text-xs transition-all duration-150 hover:translate-x-0.5 cursor-pointer text-left"
                            >
                                <span className="text-[10px] font-bold text-ctp-overlay1">
                                    {item.num}
                                </span>
                                <span className={`font-semibold truncate ${item.color}`}>
                                    {item.label}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* 02 / OVERVIEW */}
                <div className="px-4 py-3.5 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-ctp-teal block">
                            02 / OVERVIEW
                        </span>
                        <h2 className="text-sm font-bold text-ctp-text">
                            {data.role}
                        </h2>
                        <p className="text-xs text-ctp-subtext0 leading-snug">
                            Building reliable backend &amp; full-stack systems with{" "}
                            <span className="text-ctp-sapphire">{data.stats?.[0]?.value ?? "Node.js / React.js"}</span>{" "}
                            and{" "}
                            <span className="text-ctp-teal">{data.stats?.[1]?.value ?? "PostgreSQL & MongoDB"}</span>.
                        </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-ctp-green font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-ctp-green animate-pulse" />
                            {data.status}
                        </span>
                    </div>
                </div>

                {/* 03 / ACTIONS */}
                <div className="px-4 py-3.5 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-ctp-sapphire block">
                            03 / ACTIONS
                        </span>
                        <h2 className="text-sm font-bold text-ctp-text">
                            Quick search &amp; resume
                        </h2>
                        <p className="text-xs text-ctp-subtext0 leading-snug">
                            Press <kbd className="text-ctp-text font-semibold">Ctrl+K</kbd> anytime to jump to projects or open the CV preview.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={onOpenCommandPalette}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-ctp-crust/80 hover:bg-ctp-surface0 text-ctp-text text-xs transition-colors cursor-pointer"
                        >
                            <Search className="!text-sm text-ctp-pink" />
                            <span>Search</span>
                        </button>
                        <button
                            type="button"
                            onClick={onOpenCv}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-ctp-crust/80 hover:bg-ctp-surface0 text-ctp-green text-xs transition-colors cursor-pointer"
                        >
                            <Description className="!text-sm" />
                            <span>Resume</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
