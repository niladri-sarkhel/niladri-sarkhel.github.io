import { SectionHeader, TuiPane } from "./TuiPane";

const EDUCATION_ASCII = [
    "███████╗██████╗ ██╗   ██╗ ██████╗ █████╗ ████████╗██╗ ██████╗ ███╗   ██╗",
    "██╔════╝██╔══██╗██║   ██║██╔════╝██╔══██╗╚══██╔══╝██║██╔═══██╗████╗  ██║",
    "█████╗  ██║  ██║██║   ██║██║     ███████║   ██║   ██║██║   ██║██╔██╗ ██║",
    "██╔══╝  ██║  ██║██║   ██║██║     ██╔══██║   ██║   ██║██║   ██║██║╚██╗██║",
    "███████╗██████╔╝╚██████╔╝╚██████╗██║  ██║   ██║   ██║╚██████╔╝██║ ╚████║",
    "╚══════╝╚═════╝  ╚═════╝  ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝",
].join("\n");

const DEGREE_DOTS = ["bg-ctp-mauve", "bg-ctp-blue", "bg-ctp-pink"];

const COURSEWORK_COLORS = [
    "text-ctp-blue",
    "text-ctp-sapphire",
    "text-ctp-teal",
    "text-ctp-green",
    "text-ctp-yellow",
    "text-ctp-peach",
    "text-ctp-pink",
    "text-ctp-lavender",
];

const PROFICIENCY_COLORS = {
    Native: "text-ctp-green",
    Professional: "text-ctp-sapphire",
    Conversational: "text-ctp-yellow",
};

const formatScore = (item) => {
    if (item.scoreType === "cgpa") {
        return item.scoreTotal
            ? `CGPA ${item.scoreValue} / ${item.scoreTotal}`
            : `CGPA ${item.scoreValue}`;
    }
    if (item.scoreType === "percentage") {
        return `${item.scoreValue}%`;
    }
    return item.scoreValue;
};

export const Education = ({
    education = [],
    coursework = [],
    languages = [],
}) => {
    const entries = Array.isArray(education) ? education : [];

    return (
        <section
            aria-label="Education"
            className="w-full flex-1 flex flex-col justify-between gap-5 font-mono"
        >
            <SectionHeader ascii={EDUCATION_ASCII} />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left: Academic Timeline (3 Degrees) */}
                <TuiPane
                    title="academic background"
                    rightLabel={`${entries.length} records`}
                    accent="peach"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-7 p-5 sm:p-6 pt-7 flex flex-col justify-between gap-3.5 animate-stagger-1"
                >
                    {entries.map((item, idx) => {
                        const dotColor = DEGREE_DOTS[idx % DEGREE_DOTS.length];
                        const scoreLabel = formatScore(item);
                        return (
                            <div
                                key={`${item.degree}-${item.period}`}
                                className="flex-1 flex flex-col justify-center bg-ctp-crust/75 border border-ctp-surface0 hover:border-ctp-surface1 rounded-sm p-4 transition-all duration-150 hover:translate-x-0.5"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                                    <div className="flex items-start gap-2.5 min-w-0">
                                        <span
                                            aria-hidden="true"
                                            className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${dotColor}`}
                                        />
                                        <div className="min-w-0">
                                            <h2 className="text-lg sm:text-xl font-extrabold text-ctp-blue leading-snug">
                                                {item.degree}
                                            </h2>
                                            {item.period && (
                                                <span className="text-sm font-medium text-ctp-yellow">
                                                    {item.period}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {scoreLabel && (
                                        <span className="px-3 py-1 rounded-xs bg-ctp-surface0/85 text-sm sm:text-base font-bold shrink-0 text-ctp-peach">
                                            {scoreLabel}
                                        </span>
                                    )}
                                </div>

                                <div className="pl-4.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm sm:text-[15px]">
                                    <span className="text-ctp-green font-medium">
                                        {item.institution}
                                    </span>
                                    <span className="text-ctp-teal text-sm">
                                        {item.location}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </TuiPane>

                {/* Right: Relevant Coursework + Languages */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                    {/* Relevant Coursework */}
                    <TuiPane
                        title="relevant coursework"
                        rightLabel={`${coursework.length} subjects`}
                        accent="lavender"
                        bg="bg-ctp-mantle/80"
                        labelBg="bg-ctp-base"
                        className="flex-1 p-5 pt-6 flex flex-col justify-center animate-stagger-2"
                    >
                        <ul className="space-y-1.5 text-sm sm:text-[15px]">
                            {coursework.map((subject, idx) => {
                                const isLast = idx === coursework.length - 1;
                                const subjectColor =
                                    COURSEWORK_COLORS[idx % COURSEWORK_COLORS.length];
                                return (
                                    <li
                                        key={subject}
                                        className="flex items-center gap-2.5 px-3 py-1.5 rounded-xs bg-ctp-crust/70 border border-ctp-surface0 hover:bg-ctp-surface0/60 transition-all duration-150 hover:translate-x-0.5"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="text-ctp-mauve select-none shrink-0 text-sm font-bold"
                                        >
                                            {isLast ? "└─" : "├─"}
                                        </span>
                                        <span className={`font-medium ${subjectColor}`}>
                                            {subject}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </TuiPane>

                    {/* Spoken Languages Table */}
                    <TuiPane
                        title="languages"
                        rightLabel={`${languages.length} spoken`}
                        accent="teal"
                        bg="bg-ctp-mantle/80"
                        labelBg="bg-ctp-base"
                        className="shrink-0 p-4 pt-6 animate-stagger-3"
                    >
                        <div className="rounded-sm border border-ctp-surface0 bg-ctp-crust/75 grid grid-cols-3 divide-x divide-ctp-surface0 overflow-hidden text-center">
                            {languages.map((entry) => {
                                const color =
                                    PROFICIENCY_COLORS[entry.proficiency] ?? "text-ctp-subtext1";
                                return (
                                    <div key={entry.language} className="px-2 py-3 space-y-1">
                                        <div className="text-base sm:text-lg font-bold text-ctp-flamingo">
                                            {entry.language}
                                        </div>
                                        <div className={`text-sm font-semibold ${color}`}>
                                            {entry.proficiency}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </TuiPane>
                </div>
            </div>
        </section>
    );
};
