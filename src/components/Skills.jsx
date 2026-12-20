import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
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
    const entries = useMemo(() => Object.entries(skills), [skills]);
    const categories = useMemo(
        () => ["All", ...entries.map(([cat]) => cat)],
        [entries]
    );

    const trackRef = useRef(null);
    const tabRefs = useRef({});
    const [fadeEdges, setFadeEdges] = useState({ left: false, right: true });

    const activeIdx = Math.max(0, categories.indexOf(activeCategory));

    const updateFadeEdges = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        const left = track.scrollLeft > 4;
        const right = track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
        setFadeEdges((prev) =>
            prev.left === left && prev.right === right ? prev : { left, right }
        );
    }, []);

    useEffect(() => {
        updateFadeEdges();
        window.addEventListener("resize", updateFadeEdges);
        return () => window.removeEventListener("resize", updateFadeEdges);
    }, [updateFadeEdges]);

    // Smoothly center the active category pill inside the horizontal carousel track
    useEffect(() => {
        const track = trackRef.current;
        const activeEl = tabRefs.current[activeCategory];
        if (!track || !activeEl) return;

        const targetLeft =
            activeEl.offsetLeft - track.clientWidth / 2 + activeEl.clientWidth / 2;
        track.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: "smooth",
        });
    }, [activeCategory]);

    const stepCategory = (delta) => {
        const nextIdx = (activeIdx + delta + categories.length) % categories.length;
        onSelectCategory?.(categories[nextIdx]);
    };

    const visibleEntries =
        activeCategory === "All"
            ? entries
            : entries.filter(([category]) => category === activeCategory);

    return (
        <section aria-label="Skills" className="w-full flex-1 flex flex-col gap-5 font-mono">
            <SectionHeader ascii={SKILLS_ASCII} />

            {/* 80%-Width Horizontal Filter Carousel */}
            <div className="w-full pb-4 border-b border-ctp-surface0 animate-stagger-1">
                <div className="w-full md:w-4/5 mx-auto flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => stepCategory(-1)}
                        aria-label="Previous skill category"
                        className="shrink-0 inline-flex items-center gap-0.5 px-2.5 py-1.5 rounded-sm bg-ctp-mantle/95 border border-ctp-surface1 hover:bg-ctp-surface0 hover:border-ctp-surface2 text-ctp-text hover:text-ctp-mauve text-xs font-semibold transition-colors cursor-pointer group select-none"
                    >
                        <ChevronLeft className="!text-sm transition-transform duration-150 group-hover:-translate-x-0.5" />
                        <span>prev</span>
                    </button>

                    <div className="relative flex-1 min-w-0 overflow-hidden">
                        {/* Left Blurred Edge Fade */}
                        <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-y-0 left-0 w-12 z-10 bg-gradient-to-r from-ctp-base via-ctp-base/75 to-transparent backdrop-blur-[2px] transition-opacity duration-200 ${fadeEdges.left ? "opacity-100" : "opacity-0"}`}
                            style={{
                                maskImage: "linear-gradient(to right, black 45%, transparent 100%)",
                                WebkitMaskImage: "linear-gradient(to right, black 45%, transparent 100%)",
                            }}
                        />

                        <div
                            ref={trackRef}
                            onScroll={updateFadeEdges}
                            role="tablist"
                            aria-label="Filter skills by category"
                            className="overflow-x-auto no-scrollbar flex items-center gap-2 py-0.5 px-1"
                        >
                            {categories.map((cat) => {
                                const isSelected = activeCategory === cat;
                                return (
                                    <button
                                        key={cat}
                                        ref={(el) => {
                                            tabRefs.current[cat] = el;
                                        }}
                                        type="button"
                                        role="tab"
                                        aria-selected={isSelected}
                                        onClick={() => onSelectCategory?.(cat)}
                                        className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-sm text-xs transition-colors cursor-pointer ${isSelected
                                            ? "bg-ctp-mauve text-ctp-crust font-bold border border-transparent"
                                            : "bg-ctp-mantle/90 text-ctp-subtext1 border border-ctp-surface0 hover:bg-ctp-surface0/70 hover:text-ctp-text"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Right Blurred Edge Fade */}
                        <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-y-0 right-0 w-12 z-10 bg-gradient-to-l from-ctp-base via-ctp-base/75 to-transparent backdrop-blur-[2px] transition-opacity duration-200 ${fadeEdges.right ? "opacity-100" : "opacity-0"}`}
                            style={{
                                maskImage: "linear-gradient(to left, black 45%, transparent 100%)",
                                WebkitMaskImage: "linear-gradient(to left, black 45%, transparent 100%)",
                            }}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => stepCategory(1)}
                        aria-label="Next skill category"
                        className="shrink-0 inline-flex items-center gap-0.5 px-2.5 py-1.5 rounded-sm bg-ctp-mantle/95 border border-ctp-surface1 hover:bg-ctp-surface0 hover:border-ctp-surface2 text-ctp-text hover:text-ctp-mauve text-xs font-semibold transition-colors cursor-pointer group select-none"
                    >
                        <span>next</span>
                        <ChevronRight className="!text-sm transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                </div>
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
