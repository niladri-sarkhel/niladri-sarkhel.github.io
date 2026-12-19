import { GitHub, LinkedIn, Email } from "@mui/icons-material";
import { SectionHeader, TuiPane } from "./TuiPane";

const STAT_BARS = [
    { width: "92%", color: "bg-ctp-mauve", text: "text-ctp-mauve" },
    { width: "88%", color: "bg-ctp-sapphire", text: "text-ctp-sapphire" },
    { width: "84%", color: "bg-ctp-teal", text: "text-ctp-teal" },
    { width: "90%", color: "bg-ctp-peach", text: "text-ctp-peach" },
];

const FOCUS_PILLARS = [
    { label: "Backend-First", detail: "REST APIs, queues, auth & transactions", color: "text-ctp-mauve" },
    { label: "Reliability", detail: "Automated testing & clean failure handling", color: "text-ctp-teal" },
    { label: "Containerized", detail: "Reproducible Docker & CI/CD workflows", color: "text-ctp-sapphire" },
];

const ABOUT_ASCII = [
    " █████╗ ██████╗  ██████╗ ██╗   ██╗████████╗",
    "██╔══██╗██╔══██╗██╔═══██╗██║   ██║╚══██╔══╝",
    "███████║██████╔╝██║   ██║██║   ██║   ██║   ",
    "██╔══██║██╔══██╗██║   ██║██║   ██║   ██║   ",
    "██║  ██║██████╔╝╚██████╔╝╚██████╔╝   ██║   ",
    "╚═╝  ╚═╝╚═════╝  ╚═════╝  ╚═════╝    ╚═╝   ",
].join("\n");

export const Hero = ({ data }) => {
    return (
        <section aria-label="About" className="w-full min-h-full flex flex-col justify-between gap-5 font-mono">
            <SectionHeader ascii={ABOUT_ASCII} />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left: Profile & Bio */}
                <TuiPane
                    title="profile"
                    rightLabel="bio"
                    accent="lavender"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-7 p-6 sm:p-7 pt-7 flex flex-col justify-between gap-6 animate-stagger-1"
                >
                    <div className="space-y-5">
                        <div className="inline-flex items-center gap-2 bg-ctp-surface0/70 border border-ctp-surface0 px-3 py-1 rounded-sm text-xs text-ctp-green font-medium">
                            <span className="w-2 h-2 rounded-full bg-ctp-green animate-pulse" />
                            {data.status}
                        </div>

                        <div>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-ctp-text tracking-tight mb-2">
                                {data.name}
                            </h2>
                            <p className="text-ctp-mauve font-medium text-sm sm:text-base">
                                {data.role} — {data.location}
                            </p>
                        </div>

                        <p className="text-ctp-subtext1 text-sm leading-relaxed">
                            {data.bio}
                        </p>

                        {/* Engineering Pillars */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                            {FOCUS_PILLARS.map((pillar) => (
                                <div
                                    key={pillar.label}
                                    className="bg-ctp-crust/70 border border-ctp-surface0 rounded-sm p-3 space-y-1"
                                >
                                    <span className={`text-xs font-bold block ${pillar.color}`}>
                                        {pillar.label}
                                    </span>
                                    <span className="text-[11px] text-ctp-subtext0 leading-snug block">
                                        {pillar.detail}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Social Actions */}
                    <div className="pt-5 border-t border-ctp-surface0 flex flex-wrap items-center gap-3 text-xs">
                        <a
                            href={data.socials.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-ctp-mauve hover:bg-ctp-lavender text-ctp-crust px-4 py-2 rounded-sm font-bold transition-colors"
                        >
                            <GitHub className="!text-base" />
                            <span>GitHub</span>
                        </a>
                        <a
                            href={data.socials.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-ctp-surface0/80 hover:bg-ctp-surface1 text-ctp-lavender px-4 py-2 rounded-sm font-bold transition-colors"
                        >
                            <LinkedIn className="!text-base" />
                            <span>LinkedIn</span>
                        </a>
                        <a
                            href={`mailto:${data.socials.email}`}
                            className="inline-flex items-center gap-2 bg-ctp-surface0/60 hover:bg-ctp-surface0 text-ctp-text hover:text-ctp-teal px-4 py-2 rounded-sm transition-colors"
                        >
                            <Email className="!text-base" />
                            <span>Contact</span>
                        </a>
                    </div>
                </TuiPane>

                {/* Right: Core Stack Specs */}
                <TuiPane
                    title="core specs"
                    rightLabel="stack"
                    accent="sapphire"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-5 p-5 sm:p-6 pt-7 flex flex-col justify-between gap-3.5 animate-stagger-2"
                >
                    {data.stats.map((stat, idx) => {
                        const style = STAT_BARS[idx % STAT_BARS.length];
                        return (
                            <div
                                key={stat.label}
                                className="flex-1 flex flex-col justify-center bg-ctp-crust/75 border border-ctp-surface0 hover:border-ctp-surface1 rounded-sm p-4 space-y-2 transition-colors"
                            >
                                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider">
                                    <span className="text-ctp-subtext0">{stat.label}</span>
                                    <span className={`font-bold ${style.text}`}>0{idx + 1}</span>
                                </div>
                                <div className="text-sm font-bold text-ctp-text">
                                    {stat.value}
                                </div>
                                <div className="w-full h-1.5 bg-ctp-surface0 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${style.color} animate-bar-grow`}
                                        style={{ width: style.width }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </TuiPane>
            </div>
        </section>
    );
};
