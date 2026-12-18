import { GitHub, LinkedIn, Email } from "@mui/icons-material";
import { TuiPane } from "./TuiPane";

const STAT_TELEMETRY = [
    { bar: "█████████░", pct: "94%", color: "text-ctp-mauve" },
    { bar: "█████████░", pct: "90%", color: "text-ctp-sapphire" },
    { bar: "████████░░", pct: "86%", color: "text-ctp-teal" },
    { bar: "█████████░", pct: "92%", color: "text-ctp-peach" },
];

export const Hero = ({ data }) => {
    const bufferLines = [
        {
            num: "01",
            content: (
                <h2 className="text-lg sm:text-2xl font-extrabold text-ctp-text tracking-tight">
                    <span className="text-ctp-mauve mr-2">#</span>
                    {data.name}
                </h2>
            ),
        },
        {
            num: "02",
            content: (
                <p className="text-xs sm:text-sm text-ctp-lavender font-medium">
                    <span className="text-ctp-pink mr-2">&gt;</span>
                    {data.role} — {data.location}
                </p>
            ),
        },
        { num: "03", content: <span className="block h-2" aria-hidden="true" /> },
        {
            num: "04",
            content: (
                <div className="inline-flex items-center gap-2 text-xs">
                    <span className="text-ctp-subtext0">status:</span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-ctp-green/15 border border-ctp-green/35 text-ctp-text dark:text-ctp-green font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-ctp-green animate-pulse" />
                        {data.status}
                    </span>
                </div>
            ),
        },
        { num: "05", content: <span className="block h-2" aria-hidden="true" /> },
        {
            num: "06",
            content: (
                <p className="text-xs font-bold text-ctp-sapphire">
                    <span className="text-ctp-mauve mr-1.5">##</span>Summary
                </p>
            ),
        },
        {
            num: "07",
            content: (
                <p className="text-xs sm:text-sm text-ctp-subtext1 leading-relaxed">
                    {data.bio}
                </p>
            ),
        },
    ];

    return (
        <section id="about" className="py-6 px-4 sm:px-6 font-mono">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Left Pane: Neovim Markdown Buffer */}
                <TuiPane
                    title="[2] ~/about/README.md"
                    rightLabel="RO · markdown"
                    accent="mauve"
                    className="lg:col-span-7 p-4 sm:p-5 pt-6 flex flex-col justify-between"
                >
                    <div className="space-y-1.5">
                        {bufferLines.map((line) => (
                            <div key={line.num} className="flex items-start gap-3">
                                <span
                                    aria-hidden="true"
                                    className="w-6 shrink-0 text-right text-[11px] text-ctp-overlay0 select-none pt-0.5 border-r border-ctp-surface0 pr-2"
                                >
                                    {line.num}
                                </span>
                                <div className="min-w-0 flex-1">{line.content}</div>
                            </div>
                        ))}
                        <div className="flex items-start gap-3 pt-1" aria-hidden="true">
                            <span className="w-6 shrink-0 text-right text-[11px] text-ctp-surface2 select-none border-r border-ctp-surface0 pr-2">
                                ~
                            </span>
                            <span className="text-[11px] text-ctp-overlay0">-- END OF BUFFER --</span>
                        </div>
                    </div>

                    {/* CLI Social Action Commands */}
                    <div className="mt-6 pt-4 border-t border-ctp-surface0 flex flex-wrap items-center gap-2.5 text-xs">
                        <a
                            href={data.socials.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 bg-ctp-mauve hover:bg-ctp-lavender text-ctp-base dark:text-ctp-crust px-3 py-1.5 rounded-xs font-bold transition-colors"
                        >
                            <GitHub className="!text-sm" />
                            <span>$ open github</span>
                        </a>
                        <a
                            href={data.socials.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-ctp-lavender/50 hover:bg-ctp-lavender/15 text-ctp-lavender px-3 py-1.5 rounded-xs font-bold transition-colors"
                        >
                            <LinkedIn className="!text-sm" />
                            <span>$ open linkedin</span>
                        </a>
                        <a
                            href={`mailto:${data.socials.email}`}
                            className="inline-flex items-center gap-1.5 border border-ctp-surface1 hover:border-ctp-teal text-ctp-text hover:text-ctp-teal px-3 py-1.5 rounded-xs transition-colors"
                        >
                            <Email className="!text-sm" />
                            <span>$ mailto contact</span>
                        </a>
                    </div>
                </TuiPane>

                {/* Right Pane: btop++ System Info Monitor */}
                <TuiPane
                    title="btop — system_info.sh"
                    rightLabel="uptime: ready"
                    accent="sapphire"
                    className="lg:col-span-5 p-4 sm:p-5 pt-6 flex flex-col justify-between gap-4"
                >
                    <div className="space-y-3.5">
                        {data.stats.map((stat, idx) => {
                            const meter = STAT_TELEMETRY[idx % STAT_TELEMETRY.length];
                            return (
                                <div
                                    key={stat.label}
                                    className="bg-ctp-crust/80 border border-ctp-surface0 rounded-xs p-2.5 space-y-1"
                                >
                                    <div className="flex items-center justify-between gap-2 text-[11px]">
                                        <span className="text-ctp-subtext0 uppercase tracking-wider">
                                            {stat.label}
                                        </span>
                                        <span className={`font-bold ${meter.color}`}>
                                            {meter.pct}
                                        </span>
                                    </div>
                                    <div className="text-xs font-bold text-ctp-text">
                                        {stat.value}
                                    </div>
                                    <div
                                        aria-hidden="true"
                                        className={`text-[11px] tracking-widest leading-none ${meter.color}`}
                                    >
                                        {meter.bar}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* btop Sparkline Footer */}
                    <div className="pt-3 border-t border-ctp-surface0 flex items-center justify-between text-[11px] text-ctp-subtext0">
                        <span>load avg</span>
                        <span aria-hidden="true" className="text-ctp-teal tracking-wider">
                            ▁▂▃▅▆▇█▆▅▃▂▄▆█▇▅
                        </span>
                        <span className="text-ctp-green font-bold">OK</span>
                    </div>
                </TuiPane>
            </div>
        </section>
    );
};
