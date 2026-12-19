import { Description, Search } from "@mui/icons-material";
import { TuiPane } from "./TuiPane";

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

const PALETTE_SWATCHES = [
    { cls: "bg-ctp-rosewater", name: "Rosewater" },
    { cls: "bg-ctp-flamingo", name: "Flamingo" },
    { cls: "bg-ctp-pink", name: "Pink" },
    { cls: "bg-ctp-mauve", name: "Mauve" },
    { cls: "bg-ctp-red", name: "Red" },
    { cls: "bg-ctp-peach", name: "Peach" },
    { cls: "bg-ctp-yellow", name: "Yellow" },
    { cls: "bg-ctp-green", name: "Green" },
    { cls: "bg-ctp-teal", name: "Teal" },
    { cls: "bg-ctp-sapphire", name: "Sapphire" },
    { cls: "bg-ctp-blue", name: "Blue" },
    { cls: "bg-ctp-lavender", name: "Lavender" },
];

export const Home = ({
    data,
    projectCount = 5,
    onSelectSection,
    onOpenCommandPalette,
    onOpenCv,
}) => {
    const quickNav = [
        { num: "02", index: 1, label: "/about", desc: "Profile, bio & system specs", color: "text-ctp-mauve" },
        { num: "03", index: 2, label: "/skills", desc: "Languages, backend, cloud & tools", color: "text-ctp-teal" },
        { num: "04", index: 3, label: "/projects", desc: `Selected engineering work (${projectCount})`, color: "text-ctp-sapphire" },
        { num: "05", index: 4, label: "/education", desc: "Degree & core CS coursework", color: "text-ctp-peach" },
    ];

    const overviewRows = [
        { label: "Role", value: data.role, color: "text-ctp-mauve" },
        { label: "Location", value: data.location, color: "text-ctp-lavender" },
        { label: "Stack", value: data.stats?.[0]?.value ?? "Node.js / React.js", color: "text-ctp-sapphire" },
        { label: "Databases", value: data.stats?.[1]?.value ?? "PostgreSQL & MongoDB", color: "text-ctp-teal" },
        { label: "Status", value: `● ${data.status}`, color: "text-ctp-green" },
    ];

    return (
        <section aria-label="Home" className="w-full min-h-full flex flex-col justify-between gap-6 font-mono">
            <h1 className="sr-only">
                {data.name} — {data.role}
            </h1>

            {/* Centerpiece ASCII Banner */}
            <div className="flex-1 flex flex-col items-center justify-center py-2 sm:py-4 animate-stagger-1">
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
                <p className="mt-5 text-xs sm:text-sm text-ctp-subtext1 tracking-wide text-center">
                    <span className="text-ctp-text font-semibold">{data.role}</span>
                    <span className="mx-2.5 text-ctp-surface2">·</span>
                    <span className="text-ctp-subtext0">{data.location}</span>
                </p>
            </div>

            {/* Bottom Full-Width TUI Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-stagger-2">
                {/* Left: Section Index */}
                <TuiPane
                    title="sections"
                    rightLabel="navigate"
                    accent="lavender"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-6 p-5 pt-6 flex flex-col justify-between gap-4"
                >
                    <div className="space-y-1.5 text-xs">
                        {quickNav.map((item) => (
                            <button
                                key={item.num}
                                type="button"
                                onClick={() => onSelectSection?.(item.index)}
                                className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-sm hover:bg-ctp-surface0/70 transition-all duration-150 group cursor-pointer text-left"
                            >
                                <span className="flex items-center gap-2.5 shrink-0 transition-transform duration-150 group-hover:translate-x-1">
                                    <span className="px-1.5 py-0.5 rounded-xs bg-ctp-surface0 text-ctp-mauve font-bold text-[10px]">
                                        {item.num}
                                    </span>
                                    <span className={`font-bold ${item.color}`}>
                                        {item.label}
                                    </span>
                                </span>
                                <span className="text-[11px] text-ctp-subtext0 truncate">
                                    {item.desc}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="border-t border-ctp-surface0 pt-3 flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={onOpenCommandPalette}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ctp-surface0/80 hover:bg-ctp-surface1 text-ctp-text text-xs transition-colors cursor-pointer"
                        >
                            <Search className="!text-sm text-ctp-pink" />
                            <span>Quick Search</span>
                        </button>
                        <button
                            type="button"
                            onClick={onOpenCv}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ctp-surface0/80 hover:bg-ctp-surface1 text-ctp-green text-xs transition-colors cursor-pointer"
                        >
                            <Description className="!text-sm" />
                            <span>View Resume</span>
                        </button>
                    </div>
                </TuiPane>

                {/* Right: Profile Overview */}
                <TuiPane
                    title="overview"
                    rightLabel="profile"
                    accent="teal"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-6 p-5 pt-6 flex flex-col justify-between gap-4"
                >
                    <div className="text-xs sm:text-[13px] space-y-2.5">
                        {overviewRows.map((row) => (
                            <div
                                key={row.label}
                                className="grid grid-cols-[6rem_1fr] gap-2 items-baseline"
                            >
                                <span className="text-ctp-subtext0">{row.label}</span>
                                <span className={`font-medium break-words ${row.color}`}>
                                    {row.value}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="pt-3 border-t border-ctp-surface0 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-ctp-subtext0">catppuccin mocha</span>
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                            {PALETTE_SWATCHES.map((swatch) => (
                                <span
                                    key={swatch.name}
                                    title={swatch.name}
                                    className={`w-3 h-3 rounded-[2px] ${swatch.cls} transition-transform duration-150 hover:scale-125`}
                                />
                            ))}
                        </div>
                    </div>
                </TuiPane>
            </div>
        </section>
    );
};
