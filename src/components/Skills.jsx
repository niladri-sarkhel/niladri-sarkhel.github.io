import { TuiPane } from "./TuiPane";

const CATEGORY_ACCENTS = [
    { accent: "mauve", text: "text-ctp-mauve", bar: "▰▰▰▰▰▰▰▰▱▱" },
    { accent: "sapphire", text: "text-ctp-sapphire", bar: "▰▰▰▰▰▰▰▰▰▱" },
    { accent: "teal", text: "text-ctp-teal", bar: "▰▰▰▰▰▰▰▰▱▱" },
    { accent: "pink", text: "text-ctp-pink", bar: "▰▰▰▰▰▰▰▱▱▱" },
    { accent: "yellow", text: "text-ctp-yellow", bar: "▰▰▰▰▰▰▰▱▱▱" },
    { accent: "peach", text: "text-ctp-peach", bar: "▰▰▰▰▰▰▰▰▰▱" },
    { accent: "lavender", text: "text-ctp-lavender", bar: "▰▰▰▰▰▰▰▱▱▱" },
];

export const Skills = ({ skills, activeCategory = "All", onSelectCategory }) => {
    const entries = Object.entries(skills);
    const totalSkills = entries.reduce((sum, [, items]) => sum + items.length, 0);

    const visibleEntries =
        activeCategory === "All"
            ? entries
            : entries.filter(([category]) => category === activeCategory);

    return (
        <section id="skills" className="py-6 px-4 sm:px-6 font-mono">
            <TuiPane
                title="[4] ~/skills — btop capability monitor"
                rightLabel={`${totalSkills} pkgs · ${entries.length} modules`}
                accent="teal"
                className="p-4 sm:p-5 pt-6"
            >
                {/* btop Filter Bar */}
                <div className="flex flex-wrap items-center gap-1.5 pb-4 mb-4 border-b border-ctp-surface0 text-[11px]">
                    <span className="text-ctp-subtext0 mr-1">filter:</span>
                    {["All", ...entries.map(([cat]) => cat)].map((cat) => {
                        const isSelected = activeCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => onSelectCategory?.(cat)}
                                className={`px-2 py-0.5 rounded-xs border transition-colors cursor-pointer ${isSelected
                                    ? "bg-ctp-mauve text-ctp-base dark:text-ctp-crust border-ctp-mauve font-bold"
                                    : "bg-ctp-crust/80 text-ctp-subtext1 border-ctp-surface0 hover:border-ctp-mauve/60 hover:text-ctp-text"
                                    }`}
                            >
                                {cat === "All" ? "all" : cat}
                            </button>
                        );
                    })}
                </div>

                {/* btop Multi-Panel Module Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {visibleEntries.map(([category, items]) => {
                        const origIdx = entries.findIndex(([c]) => c === category);
                        const style = CATEGORY_ACCENTS[origIdx % CATEGORY_ACCENTS.length];
                        return (
                            <TuiPane
                                key={category}
                                title={category}
                                rightLabel={`${items.length} pkgs`}
                                accent={style.accent}
                                bg="bg-ctp-crust/80"
                                labelBg="bg-ctp-mantle"
                                className="p-4 pt-5"
                            >
                                <div className="flex items-center justify-between text-[10px] mb-3 pb-2 border-b border-ctp-surface0">
                                    <span className="text-ctp-subtext0">module load</span>
                                    <span aria-hidden="true" className={`tracking-widest ${style.text}`}>
                                        {style.bar}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {items.map((skill) => (
                                        <span
                                            key={skill}
                                            className="bg-ctp-base border border-ctp-surface0 hover:border-ctp-mauve/60 text-ctp-text text-xs px-2 py-0.5 rounded-xs transition-colors"
                                        >
                                            <span className={`${style.text} mr-1`}>›</span>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </TuiPane>
                        );
                    })}
                </div>
            </TuiPane>
        </section>
    );
};
