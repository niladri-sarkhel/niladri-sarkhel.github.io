import { SectionHeader, TuiPane } from "./TuiPane";

const EDUCATION_ASCII = [
    "███████╗██████╗ ██╗   ██╗ ██████╗ █████╗ ████████╗██╗ ██████╗ ███╗   ██╗",
    "██╔════╝██╔══██╗██║   ██║██╔════╝██╔══██╗╚══██╔══╝██║██╔═══██╗████╗  ██║",
    "█████╗  ██║  ██║██║   ██║██║     ███████║   ██║   ██║██║   ██║██╔██╗ ██║",
    "██╔══╝  ██║  ██║██║   ██║██║     ██╔══██║   ██║   ██║██║   ██║██║╚██╗██║",
    "███████╗██████╔╝╚██████╔╝╚██████╗██║  ██║   ██║   ██║╚██████╔╝██║ ╚████║",
    "╚══════╝╚═════╝  ╚═════╝  ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝",
].join("\n");

export const Education = ({ education }) => {
    const focusItems = education?.focus ?? [];

    const metaRows = [
        { label: "Institution", value: education.institution, color: "text-ctp-peach" },
        { label: "Location", value: education.location, color: "text-ctp-text" },
        { label: "Period", value: education.period, color: "text-ctp-lavender" },
    ];

    return (
        <section
            aria-label="Education"
            className="w-full min-h-full flex flex-col justify-between gap-5 font-mono"
        >
            <SectionHeader ascii={EDUCATION_ASCII} />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left: Degree Overview */}
                <TuiPane
                    title="degree"
                    rightLabel={education.period}
                    accent="peach"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-6 p-6 sm:p-7 pt-7 flex flex-col justify-between gap-6 animate-stagger-1"
                >
                    <div className="space-y-4">
                        <span className="inline-block px-2.5 py-1 rounded-xs bg-ctp-surface0 text-ctp-peach text-xs font-bold">
                            {education.period}
                        </span>

                        <h2 className="text-2xl sm:text-3xl font-extrabold text-ctp-text leading-snug">
                            {education.degree}
                        </h2>

                        <p className="text-sm text-ctp-subtext1 leading-relaxed">
                            Undergraduate computer science foundation centered on backend systems,
                            databases, automated testing, and containerized deployment workflows.
                        </p>
                    </div>

                    <div className="pt-4 border-t border-ctp-surface0 space-y-2.5 text-xs sm:text-[13px]">
                        {metaRows.map((row) => (
                            <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-2">
                                <span className="text-ctp-subtext0">{row.label}</span>
                                <span className={`font-medium ${row.color}`}>{row.value}</span>
                            </div>
                        ))}
                    </div>
                </TuiPane>

                {/* Right: Core Focus Areas Tree */}
                <TuiPane
                    title="core focus areas"
                    rightLabel={`${focusItems.length} topics`}
                    accent="lavender"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-6 p-6 sm:p-7 pt-7 flex flex-col justify-center animate-stagger-2"
                >
                    <ul className="space-y-3 text-xs sm:text-sm">
                        {focusItems.map((item, idx) => {
                            const isLast = idx === focusItems.length - 1;
                            return (
                                <li
                                    key={item}
                                    className="flex items-center gap-3 bg-ctp-crust/75 border border-ctp-surface0 hover:border-ctp-surface1 rounded-sm px-4 py-3.5 transition-all duration-150 hover:translate-x-1"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="text-ctp-peach select-none shrink-0 font-bold"
                                    >
                                        {isLast ? "└──" : "├──"}
                                    </span>
                                    <span className="text-ctp-text font-medium">{item}</span>
                                </li>
                            );
                        })}
                    </ul>
                </TuiPane>
            </div>
        </section>
    );
};
