import { useTheme } from "../context/ThemeContext";
import { TuiPane } from "./TuiPane";

const ASCII_BANNER = [
    "███╗   ██╗██╗██╗      █████╗ ██████╗ ██████╗ ██╗",
    "████╗  ██║██║██║     ██╔══██╗██╔══██╗██╔══██╗██║",
    "██╔██╗ ██║██║██║     ███████║██║  ██║██████╔╝██║",
    "██║╚██╗██║██║██║     ██╔══██║██║  ██║██╔══██╗██║",
    "██║ ╚████║██║███████╗██║  ██║██████╔╝██║  ██║██║",
    "╚═╝  ╚═══╝╚═╝╚══════╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝",
    "",
    "███████╗ █████╗ ██████╗ ██╗  ██╗██╗  ██╗███████╗██╗",
    "██╔════╝██╔══██╗██╔══██╗██║ ██╔╝██║  ██║██╔════╝██║",
    "███████╗███████║██████╔╝█████╔╝ ███████║█████╗  ██║",
    "╚════██║██╔══██║██╔══██╗██╔═██╗ ██╔══██║██╔══╝  ██║",
    "███████║██║  ██║██║  ██║██║  ██╗██║  ██║███████╗███████╗",
    "╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚══════╝",
].join("\n");

const PALETTE_SWATCHES = [
    "bg-ctp-rosewater",
    "bg-ctp-flamingo",
    "bg-ctp-pink",
    "bg-ctp-mauve",
    "bg-ctp-red",
    "bg-ctp-peach",
    "bg-ctp-yellow",
    "bg-ctp-green",
    "bg-ctp-teal",
    "bg-ctp-sapphire",
    "bg-ctp-blue",
    "bg-ctp-lavender",
];

export const Home = ({ data, projectCount = 5, onOpenCommandPalette, onOpenCv }) => {
    const { darkMode } = useTheme();

    const quickNav = [
        { key: "2", cmd: "/about", desc: "README.md & btop system spec", href: "#about", color: "text-ctp-mauve" },
        { key: "3", cmd: "/projects", desc: `lazygit split inspector (${projectCount})`, href: "#projects", color: "text-ctp-sapphire" },
        { key: "4", cmd: "/skills", desc: "btop capability monitor", href: "#skills", color: "text-ctp-teal" },
        { key: "5", cmd: "/education", desc: "git log --graph timeline", href: "#education", color: "text-ctp-peach" },
    ];

    const fastfetchRows = [
        { label: "role", value: data.role, color: "text-ctp-mauve" },
        { label: "loc", value: data.location, color: "text-ctp-lavender" },
        { label: "stack", value: data.stats?.[0]?.value ?? "Node.js / React.js", color: "text-ctp-sapphire" },
        { label: "tools", value: data.stats?.[3]?.value ?? "Docker, Neovim, Linux", color: "text-ctp-teal" },
        { label: "theme", value: `Catppuccin ${darkMode ? "Mocha" : "Latte"}`, color: "text-ctp-pink" },
        { label: "status", value: `● ${data.status}`, color: "text-ctp-green" },
    ];

    return (
        <section id="home" className="pt-8 pb-6 px-4 sm:px-6 font-mono">
            <h1 className="sr-only">
                {data.name} — {data.role}
            </h1>

            <TuiPane
                title="[1] ~/home — dashboard.nvim"
                rightLabel={`catppuccin:${darkMode ? "mocha" : "latte"}`}
                accent="mauve"
                active
                className="p-5 sm:p-7"
            >
                {/* Interactive Shell Prompt */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-4 mb-5 border-b border-ctp-surface0">
                    <div className="flex items-center gap-2">
                        <span className="text-ctp-mauve font-bold">❯</span>
                        <span className="text-ctp-green font-semibold">fastfetch</span>
                        <span className="text-ctp-peach">--logo</span>
                        <span className="text-ctp-lavender">~/home/banner.ascii</span>
                        <span className="tui-cursor" aria-hidden="true" />
                    </div>
                    <span className="text-[10px] text-ctp-subtext0 hidden sm:inline">
                        tty1 · 256color
                    </span>
                </div>

                {/* Exact ASCII Name Banner */}
                <div className="overflow-x-auto pb-2 mb-6 flex justify-start sm:justify-center">
                    <pre
                        aria-hidden="true"
                        className="ascii-banner-text font-mono font-bold whitespace-pre leading-[1.14] tracking-normal select-all text-[clamp(0.42rem,1.42vw,1.02rem)]"
                    >
                        {ASCII_BANNER}
                    </pre>
                </div>

                {/* Two-Pane alpha.nvim Keymap Launcher + fastfetch Info */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
                    {/* Left: alpha.nvim Quick Keymaps */}
                    <TuiPane
                        title="keymaps"
                        rightLabel="normal mode"
                        accent="lavender"
                        bg="bg-ctp-crust/70"
                        labelBg="bg-ctp-mantle"
                        className="lg:col-span-6 p-4 pt-5"
                    >
                        <div className="space-y-1 text-xs">
                            {quickNav.map((item) => (
                                <a
                                    key={item.key}
                                    href={item.href}
                                    className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xs hover:bg-ctp-surface0/70 transition-colors group"
                                >
                                    <span className="flex items-center gap-2.5 min-w-0">
                                        <kbd className="px-1.5 py-0.5 rounded-xs bg-ctp-surface0 text-ctp-mauve font-bold text-[10px] shrink-0">
                                            {item.key}
                                        </kbd>
                                        <span className={`font-bold shrink-0 ${item.color} group-hover:underline`}>
                                            {item.cmd}
                                        </span>
                                    </span>
                                    <span className="text-[11px] text-ctp-subtext0 truncate">
                                        {item.desc}
                                    </span>
                                </a>
                            ))}

                            <div className="border-t border-ctp-surface0 my-2" />

                            <button
                                type="button"
                                onClick={onOpenCommandPalette}
                                className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-xs hover:bg-ctp-surface0/70 transition-colors group cursor-pointer text-left"
                            >
                                <span className="flex items-center gap-2.5">
                                    <kbd className="px-1.5 py-0.5 rounded-xs bg-ctp-surface0 text-ctp-pink font-bold text-[10px]">
                                        /
                                    </kbd>
                                    <span className="font-bold text-ctp-pink group-hover:underline">
                                        fzf
                                    </span>
                                </span>
                                <span className="text-[11px] text-ctp-subtext0 truncate">
                                    fuzzy find sections, projects &amp; actions
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={onOpenCv}
                                className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-xs hover:bg-ctp-surface0/70 transition-colors group cursor-pointer text-left"
                            >
                                <span className="flex items-center gap-2.5">
                                    <kbd className="px-1.5 py-0.5 rounded-xs bg-ctp-surface0 text-ctp-green font-bold text-[10px]">
                                        r
                                    </kbd>
                                    <span className="font-bold text-ctp-green group-hover:underline">
                                        cv.pdf
                                    </span>
                                </span>
                                <span className="text-[11px] text-ctp-subtext0 truncate">
                                    open resume in zathura preview
                                </span>
                            </button>
                        </div>
                    </TuiPane>

                    {/* Right: fastfetch System Summary */}
                    <TuiPane
                        title="fastfetch"
                        rightLabel="host info"
                        accent="teal"
                        bg="bg-ctp-crust/70"
                        labelBg="bg-ctp-mantle"
                        className="lg:col-span-6 p-4 pt-5 flex flex-col justify-between gap-4"
                    >
                        <div className="text-xs space-y-1.5">
                            <div className="font-bold pb-1.5 border-b border-ctp-surface0 flex items-center justify-between">
                                <span>
                                    <span className="text-ctp-green">niladri</span>
                                    <span className="text-ctp-subtext0">@</span>
                                    <span className="text-ctp-mauve">portfolio</span>
                                </span>
                                <span className="text-[10px] text-ctp-subtext0">
                                    nvim v0.11 · linux
                                </span>
                            </div>

                            {fastfetchRows.map((row) => (
                                <div
                                    key={row.label}
                                    className="grid grid-cols-[4.5rem_1fr] gap-2 items-baseline"
                                >
                                    <span className="text-ctp-subtext0">{row.label}</span>
                                    <span className={`font-medium break-words ${row.color}`}>
                                        {row.value}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Classic Terminal Palette Block Row */}
                        <div className="pt-2 border-t border-ctp-surface0 flex items-center justify-between gap-2">
                            <span className="text-[10px] text-ctp-subtext0">palette</span>
                            <div className="flex items-center gap-1" aria-hidden="true">
                                {PALETTE_SWATCHES.map((swatch) => (
                                    <span
                                        key={swatch}
                                        className={`w-3.5 h-2.5 rounded-[2px] ${swatch}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </TuiPane>
                </div>
            </TuiPane>
        </section>
    );
};
