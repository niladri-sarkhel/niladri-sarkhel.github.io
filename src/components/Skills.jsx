import { SectionHeader, TuiPane } from "./TuiPane";
import { SkillIcon } from "./SkillIcon";

const CATEGORY_ACCENTS = [
    { accent: "mauve", text: "text-ctp-mauve" },
    { accent: "sapphire", text: "text-ctp-sapphire" },
    { accent: "teal", text: "text-ctp-teal" },
    { accent: "pink", text: "text-ctp-pink" },
    { accent: "yellow", text: "text-ctp-yellow" },
    { accent: "peach", text: "text-ctp-peach" },
    { accent: "lavender", text: "text-ctp-lavender" },
];

const SKILLS_ASCII = [
    "███████╗██╗  ██╗██╗██╗     ██╗     ███████╗",
    "██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝",
    "███████╗█████╔╝ ██║██║     ██║     ███████╗",
    "╚════██║██╔═██╗ ██║██║     ██║     ╚════██║",
    "███████║██║  ██╗██║███████╗███████╗███████║",
    "╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝",
].join("\n");

export const Skills = ({ skills, activeCategory = "All", onSelectCategory }) => {
    const entries = Object.entries(skills);

    const visibleEntries =
        activeCategory === "All"
            ? entries
            : entries.filter(([category]) => category === activeCategory);

    return (
        <section aria-label="Skills" className="w-full min-h-full flex flex-col gap-5 font-mono">
            <SectionHeader ascii={SKILLS_ASCII} />

            {/* Centered Category Filter Bar */}
            <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap items-center justify-center gap-2 pb-4 border-b border-ctp-surface0 animate-stagger-1"
            >
                {["All", ...entries.map(([cat]) => cat)].map((cat) => {
                    const isSelected = activeCategory === cat;
                    return (
                        <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => onSelectCategory?.(cat)}
                            className={`px-3 py-1.5 rounded-sm text-xs transition-colors cursor-pointer ${isSelected
                                ? "bg-ctp-mauve text-ctp-crust font-bold"
                                : "bg-ctp-mantle/90 text-ctp-subtext1 border border-ctp-surface0 hover:bg-ctp-surface0/70 hover:text-ctp-text"
                                }`}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            {/* Spacious Multi-Column Skill Dashboards */}
            <div
                className={`flex-1 grid gap-4 content-center animate-stagger-2 ${visibleEntries.length === 1
                    ? "grid-cols-1"
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    }`}
            >
                {visibleEntries.map(([category, items]) => {
                    const origIdx = entries.findIndex(([c]) => c === category);
                    const style = CATEGORY_ACCENTS[origIdx % CATEGORY_ACCENTS.length];
                    return (
                        <TuiPane
                            key={category}
                            title={category}
                            rightLabel={`${items.length} items`}
                            accent={style.accent}
                            bg="bg-ctp-mantle/80"
                            labelBg="bg-ctp-base"
                            className="p-4 sm:p-5 pt-6 flex flex-col justify-start"
                        >
                            <div className="flex flex-wrap gap-2">
                                {items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="inline-flex items-center gap-2 bg-ctp-crust/80 border border-ctp-surface0 hover:bg-ctp-surface0/75 text-ctp-text text-[13px] px-3 py-1.5 rounded-xs transition-all duration-150 hover:-translate-y-0.5"
                                    >
                                        <span>{skill}</span>
                                        <SkillIcon name={skill} />
                                    </span>
                                ))}
                            </div>
                        </TuiPane>
                    );
                })}
            </div>
        </section>
    );
};
