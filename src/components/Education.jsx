import { TuiPane } from "./TuiPane";

export const Education = ({ education }) => {
    return (
        <section id="education" className="py-6 px-4 sm:px-6 font-mono">
            <TuiPane
                title="[5] ~/education — git log --graph"
                rightLabel="HEAD -> main"
                accent="peach"
                className="p-4 sm:p-5 pt-6"
            >
                <div className="bg-ctp-crust/80 border border-ctp-surface0 rounded-sm p-4 sm:p-5 text-xs space-y-4">
                    {/* Git Log Commit Header */}
                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-ctp-mauve font-extrabold">*</span>
                            <span className="text-ctp-yellow font-bold">commit btech-cse</span>
                            <span className="text-ctp-pink font-bold">(HEAD -&gt; main, tag: {education.period})</span>
                        </div>
                        <div className="flex items-start gap-2.5 text-ctp-subtext1">
                            <span className="text-ctp-surface2 select-none">│</span>
                            <div>
                                <span className="text-ctp-subtext0">Author:   </span>
                                <span className="text-ctp-peach font-semibold">{education.institution}</span>
                            </div>
                        </div>
                        <div className="flex items-start gap-2.5 text-ctp-subtext1">
                            <span className="text-ctp-surface2 select-none">│</span>
                            <div>
                                <span className="text-ctp-subtext0">Location: </span>
                                <span>{education.location}</span>
                            </div>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <span className="text-ctp-surface2 select-none">│</span>
                            <h3 className="text-sm sm:text-base font-extrabold text-ctp-text pt-1">
                                {education.degree}
                            </h3>
                        </div>
                    </div>

                    {/* Tree-Style Core Focus Areas */}
                    <div className="pt-3 border-t border-ctp-surface0 space-y-1.5">
                        <div className="text-ctp-lavender font-bold text-[11px] mb-2">
                            ~/education/core-focus/
                        </div>
                        <ul className="space-y-1.5">
                            {education.focus.map((item, idx) => {
                                const isLast = idx === education.focus.length - 1;
                                return (
                                    <li key={item} className="flex items-start gap-2 text-xs">
                                        <span
                                            aria-hidden="true"
                                            className="text-ctp-peach select-none shrink-0"
                                        >
                                            {isLast ? "└──" : "├──"}
                                        </span>
                                        <span className="text-ctp-text">{item}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </TuiPane>
        </section>
    );
};
