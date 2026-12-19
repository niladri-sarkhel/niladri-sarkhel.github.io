import { Search, Description } from "@mui/icons-material";
import { ProgressBar } from "./ProgressBar";

export const Navbar = ({
    sections,
    activeIndex,
    onSelectSection,
    onOpenCommandPalette,
    onOpenCv,
}) => {
    const progress = ((activeIndex + 1) / sections.length) * 100;

    return (
        <header className="relative z-40 w-full shrink-0 bg-ctp-mantle/95 backdrop-blur-md border-b border-ctp-surface0">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 sm:gap-5 font-mono">
                {/* Left: Monogram & Name */}
                <button
                    type="button"
                    onClick={() => onSelectSection(0)}
                    className="flex items-center gap-2.5 shrink-0 group cursor-pointer"
                >
                    <span className="w-8 h-8 rounded-md bg-ctp-surface0/80 border border-ctp-surface1 group-hover:bg-ctp-surface0 flex items-center justify-center text-ctp-mauve font-bold text-xs transition-colors">
                        NS
                    </span>
                    <span className="hidden sm:inline font-bold text-xs text-ctp-text tracking-tight group-hover:text-ctp-mauve transition-colors">
                        niladri.sarkhel
                    </span>
                </button>

                {/* Center: Quick Search Trigger */}
                <div className="flex-1 max-w-xs sm:max-w-sm mx-auto">
                    <button
                        type="button"
                        onClick={onOpenCommandPalette}
                        className="w-full flex items-center gap-2 bg-ctp-crust border border-ctp-surface0 hover:border-ctp-surface2 text-ctp-subtext0 px-2.5 py-1.5 rounded-sm text-xs transition-colors group cursor-pointer"
                        aria-label="Open quick search"
                    >
                        <Search className="!text-sm text-ctp-subtext0 group-hover:text-ctp-mauve transition-colors" />
                        <span className="truncate text-[11px]">Search sections or projects...</span>
                        <kbd className="hidden md:inline bg-ctp-surface0 px-1.5 py-0.5 rounded-xs text-[10px] text-ctp-subtext1 ml-auto">
                            Ctrl+K
                        </kbd>
                    </button>
                </div>

                {/* Right: Section Tabs & Resume Button */}
                <div className="flex items-center gap-2 shrink-0">
                    <nav aria-label="Primary" className="hidden lg:flex items-center gap-1.5 text-[11px]">
                        {sections.map((section, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <button
                                    key={section.id}
                                    type="button"
                                    onClick={() => onSelectSection(idx)}
                                    aria-current={isActive ? "page" : undefined}
                                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-xs border transition-all cursor-pointer ${isActive
                                        ? "bg-ctp-surface0 border-ctp-surface1 font-bold"
                                        : "border-transparent opacity-80 hover:opacity-100 hover:bg-ctp-surface0/50"
                                        }`}
                                >
                                    <span className="px-1 py-0.5 rounded-[2px] bg-ctp-surface0/90 text-ctp-mauve font-bold text-[10px] leading-none">
                                        0{idx + 1}
                                    </span>
                                    <span className={`font-semibold ${section.color}`}>
                                        {section.label}
                                    </span>
                                </button>
                            );
                        })}
                    </nav>

                    <button
                        type="button"
                        onClick={onOpenCv}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-xs bg-ctp-surface0/80 hover:bg-ctp-surface1 text-ctp-green border border-ctp-surface1 transition-colors cursor-pointer"
                        title="View Resume"
                    >
                        <Description className="!text-xs" />
                        <span className="hidden sm:inline">Resume</span>
                        <span className="sm:hidden">CV</span>
                    </button>
                </div>
            </div>

            <ProgressBar progress={progress} />
        </header>
    );
};
