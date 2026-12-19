import { KeyboardArrowUp, KeyboardArrowDown } from "@mui/icons-material";

export const VerticalCarouselNav = ({
    sections,
    activeIndex,
    onSelect,
    onPrev,
    onNext,
}) => {
    return (
        <>
            {/* Desktop / Tablet: Vertical Carousel Control Just Outside Container */}
            <aside
                aria-label="Section carousel controls"
                className="hidden md:flex relative z-30 w-14 shrink-0 flex-col items-center justify-center gap-3 pl-4 select-none"
            >
                {/* Vertical Indicator Pills / Dots in Matching Floating Container */}
                <div
                    role="tablist"
                    aria-orientation="vertical"
                    aria-label="Portfolio sections"
                    className="w-9 py-3 rounded-lg border border-ctp-surface1 bg-ctp-mantle/95 flex flex-col items-center gap-3"
                >
                    {sections.map((section, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={section.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-label={`Go to ${section.label}`}
                                onClick={() => onSelect(idx)}
                                className="group relative flex items-center justify-center py-0.5 px-2 cursor-pointer"
                            >
                                {/* Hover Tooltip */}
                                <span className="pointer-events-none absolute right-full mr-2.5 px-2 py-0.5 rounded-sm bg-ctp-mantle border border-ctp-surface1 text-[11px] font-mono whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shadow-lg">
                                    <span className="text-ctp-mauve mr-1.5">0{idx + 1}</span>
                                    <span className={section.color ?? "text-ctp-text"}>
                                        {section.label}
                                    </span>
                                </span>

                                {/* Elongated Active Vertical Pill / Inactive Dot */}
                                <span
                                    className={`block rounded-full transition-all duration-300 ${isActive
                                        ? "w-2 h-7 bg-ctp-mauve"
                                        : "w-2 h-2 bg-ctp-surface2 group-hover:bg-ctp-subtext0"
                                        }`}
                                />
                            </button>
                        );
                    })}
                </div>

                {/* Bordered Vertical Up / Down Arrow Buttons */}
                <div className="flex flex-col items-center gap-2">
                    <button
                        type="button"
                        onClick={onPrev}
                        aria-label="Previous section"
                        title="Previous section (↑)"
                        className="w-9 h-9 rounded-lg border border-ctp-surface1 bg-ctp-mantle/95 text-ctp-text hover:border-ctp-surface2 hover:text-ctp-mauve hover:bg-ctp-surface0 flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <KeyboardArrowUp className="!text-xl" />
                    </button>
                    <button
                        type="button"
                        onClick={onNext}
                        aria-label="Next section"
                        title="Next section (↓)"
                        className="w-9 h-9 rounded-lg border border-ctp-surface1 bg-ctp-mantle/95 text-ctp-text hover:border-ctp-surface2 hover:text-ctp-mauve hover:bg-ctp-surface0 flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <KeyboardArrowDown className="!text-xl" />
                    </button>
                </div>
            </aside>

            {/* Mobile: Compact Bottom Carousel Bar */}
            <div
                aria-label="Section carousel controls"
                className="flex md:hidden items-center justify-between px-4 py-2.5 bg-ctp-mantle/95 border-t border-ctp-surface0 shrink-0 select-none"
            >
                <div className="flex items-center gap-2.5">
                    {sections.map((section, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={section.id}
                                type="button"
                                aria-label={`Go to ${section.label}`}
                                onClick={() => onSelect(idx)}
                                className="py-1 cursor-pointer"
                            >
                                <span
                                    className={`block rounded-full transition-all duration-300 ${isActive
                                        ? "h-2 w-6 bg-ctp-mauve"
                                        : "h-2 w-2 bg-ctp-surface2"
                                        }`}
                                />
                            </button>
                        );
                    })}
                    <span className="ml-1 text-[11px] font-mono text-ctp-subtext0">
                        {sections[activeIndex]?.label}
                    </span>
                </div>

                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={onPrev}
                        aria-label="Previous section"
                        className="w-8 h-8 rounded-md border border-ctp-surface1 bg-ctp-base text-ctp-text hover:border-ctp-surface2 hover:text-ctp-mauve flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <KeyboardArrowUp className="!text-lg" />
                    </button>
                    <button
                        type="button"
                        onClick={onNext}
                        aria-label="Next section"
                        className="w-8 h-8 rounded-md border border-ctp-surface1 bg-ctp-base text-ctp-text hover:border-ctp-surface2 hover:text-ctp-mauve flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <KeyboardArrowDown className="!text-lg" />
                    </button>
                </div>
            </div>
        </>
    );
};
