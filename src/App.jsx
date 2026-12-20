import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { portfolioData } from "#data";

import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { VerticalCarouselNav } from "./components/VerticalCarouselNav";
import { WindowTitleBar } from "./components/WindowTitleBar";
import { CommandPalette } from "./components/CommandPalette";
import { CVModal } from "./components/CVModal";
import { AuroraBackground } from "./components/AuroraBackground";

const SECTIONS = [
    { id: "home", label: "/home", color: "text-ctp-pink" },
    { id: "about", label: "/about", color: "text-ctp-mauve" },
    { id: "skills", label: "/skills", color: "text-ctp-teal" },
    { id: "projects", label: "/projects", color: "text-ctp-sapphire" },
    { id: "education", label: "/education", color: "text-ctp-peach" },
];

const getInitialSectionIndex = () => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    const idx = SECTIONS.findIndex((s) => s.id === hash);
    return idx >= 0 ? idx : 0;
};

export default function App() {
    const [activeIndex, setActiveIndex] = useState(getInitialSectionIndex);
    const [direction, setDirection] = useState("next");
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [cvOpen, setCvOpen] = useState(false);
    const [selectedProjectId, setSelectedProjectId] = useState(
        portfolioData.projects[0]?.id ?? ""
    );
    const [skillCategory, setSkillCategory] = useState("All");

    const slideContainerRef = useRef(null);

    const goToSection = useCallback((targetIndex, options = {}) => {
        const { forcedDirection = null, pushHistory = true } = options;
        const total = SECTIONS.length;
        const wrapped = ((targetIndex % total) + total) % total;

        setActiveIndex((prev) => {
            if (wrapped === prev) return prev;
            setDirection(forcedDirection ?? (wrapped > prev ? "next" : "prev"));

            const nextHash = `#${SECTIONS[wrapped].id}`;
            if (pushHistory && window.location.hash !== nextHash) {
                window.history.pushState(null, "", nextHash);
            }

            if (slideContainerRef.current) {
                slideContainerRef.current.scrollTop = 0;
            }
            return wrapped;
        });
    }, []);

    const goNext = useCallback(() => {
        goToSection(activeIndex + 1, { forcedDirection: "next" });
    }, [activeIndex, goToSection]);

    const goPrev = useCallback(() => {
        goToSection(activeIndex - 1, { forcedDirection: "prev" });
    }, [activeIndex, goToSection]);

    // Sync browser Back/Forward history navigation without pushing duplicate entries
    useEffect(() => {
        const syncFromLocation = () => {
            const idx = getInitialSectionIndex();
            goToSection(idx, { pushHistory: false });
        };

        window.addEventListener("popstate", syncFromLocation);
        window.addEventListener("hashchange", syncFromLocation);
        return () => {
            window.removeEventListener("popstate", syncFromLocation);
            window.removeEventListener("hashchange", syncFromLocation);
        };
    }, [goToSection]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setCvOpen(false);
                setPaletteOpen((prev) => !prev);
                return;
            }

            const tag = e.target?.tagName?.toLowerCase();
            if (
                tag === "input" ||
                tag === "textarea" ||
                e.target?.isContentEditable ||
                e.ctrlKey ||
                e.metaKey ||
                e.altKey ||
                paletteOpen ||
                cvOpen
            ) {
                return;
            }

            if (e.key === "/") {
                e.preventDefault();
                setPaletteOpen(true);
            } else if (e.key >= "1" && e.key <= "5") {
                goToSection(Number(e.key) - 1);
            } else if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "j") {
                e.preventDefault();
                goNext();
            } else if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "k") {
                e.preventDefault();
                goPrev();
            } else if (e.key === "Home") {
                e.preventDefault();
                goToSection(0);
            } else if (e.key === "End") {
                e.preventDefault();
                goToSection(SECTIONS.length - 1);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [paletteOpen, cvOpen, goToSection, goNext, goPrev]);

    const currentSection = SECTIONS[activeIndex] ?? SECTIONS[0];

    const renderActiveSection = () => {
        switch (currentSection.id) {
            case "home":
                return (
                    <Home
                        data={portfolioData.profile}
                        projectCount={portfolioData.projects.length}
                        onSelectSection={goToSection}
                        onOpenCommandPalette={() => setPaletteOpen(true)}
                        onOpenCv={() => setCvOpen(true)}
                    />
                );
            case "about":
                return <Hero data={portfolioData.profile} />;
            case "skills":
                return (
                    <Skills
                        skills={portfolioData.skills}
                        activeCategory={skillCategory}
                        onSelectCategory={setSkillCategory}
                    />
                );
            case "projects":
                return (
                    <Projects
                        projects={portfolioData.projects}
                        selectedProjectId={selectedProjectId}
                        onSelectProject={setSelectedProjectId}
                    />
                );
            case "education":
                return (
                    <Education
                        education={portfolioData.education}
                        coursework={portfolioData.coursework}
                        languages={portfolioData.languages}
                    />
                );
            default:
                return null;
        }
    };

    const prevSection = SECTIONS[(activeIndex - 1 + SECTIONS.length) % SECTIONS.length];
    const nextSection = SECTIONS[(activeIndex + 1) % SECTIONS.length];

    return (
        <div className="relative h-dvh w-full overflow-hidden bg-ctp-crust text-ctp-text font-mono flex flex-col">
            <AuroraBackground />

            {/* Top Navigation Bar */}
            <Navbar
                sections={SECTIONS}
                activeIndex={activeIndex}
                onSelectSection={goToSection}
                onOpenCommandPalette={() => {
                    setCvOpen(false);
                    setPaletteOpen(true);
                }}
                onOpenCv={() => {
                    setPaletteOpen(false);
                    setCvOpen(true);
                }}
            />

            {/* Single-Section Vertical Carousel Workspace */}
            <div className="relative z-10 flex-1 min-h-0 w-full flex flex-col md:flex-row md:justify-center overflow-hidden">
                {/* Left symmetry spacer so max-w-6xl stays aligned with Navbar */}
                <div className="hidden md:block w-14 shrink-0" aria-hidden="true" />

                {/* Centered Window TUI Container */}
                <div className="flex-1 min-h-0 max-w-6xl w-full md:my-3 md:rounded-xl bg-ctp-base/95 border-x md:border border-ctp-surface0 shadow-2xl flex flex-col overflow-hidden">
                    {/* Section Window Title Bar */}
                    <WindowTitleBar section={currentSection} />

                    <main
                        ref={slideContainerRef}
                        className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 sm:px-8"
                    >
                        <div
                            key={currentSection.id}
                            className={`min-h-full flex flex-col py-4 sm:py-5 ${
                                direction === "next"
                                    ? "animate-slide-next"
                                    : "animate-slide-prev"
                            }`}
                        >
                            {renderActiveSection()}
                        </div>
                    </main>

                    {/* Docked Bottom Navigation Bar (Always Visible Across All Sections) */}
                    <div className="shrink-0 border-t border-ctp-surface0 bg-ctp-base/95 px-5 sm:px-8 py-3 flex items-center justify-between gap-3 text-[11px] text-ctp-subtext0 select-none">
                        <span className="truncate">
                            Use ↑ / ↓, 1–5, or Ctrl+K to navigate
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                            <button
                                type="button"
                                onClick={goPrev}
                                title={`Previous: ${prevSection.label}`}
                                aria-label={`Previous section: ${prevSection.label}`}
                                className={`inline-flex items-center gap-0.5 px-2 py-1 rounded-xs bg-ctp-surface0/60 hover:bg-ctp-surface0 font-bold transition-colors cursor-pointer group ${prevSection.color}`}
                            >
                                <ChevronLeft className="!text-sm transition-transform duration-150 group-hover:-translate-x-0.5" />
                                <span>prev</span>
                            </button>
                            <button
                                type="button"
                                onClick={goNext}
                                title={`Next: ${nextSection.label}`}
                                aria-label={`Next section: ${nextSection.label}`}
                                className={`inline-flex items-center gap-0.5 px-2 py-1 rounded-xs bg-ctp-surface0/60 hover:bg-ctp-surface0 font-bold transition-colors cursor-pointer group ${nextSection.color}`}
                            >
                                <span>next</span>
                                <ChevronRight className="!text-sm transition-transform duration-150 group-hover:translate-x-0.5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Vertical Carousel Control Just Outside Container */}
                <VerticalCarouselNav
                    sections={SECTIONS}
                    activeIndex={activeIndex}
                    onSelect={goToSection}
                    onPrev={goPrev}
                    onNext={goNext}
                />
            </div>

            {/* Quick Search Modal */}
            <CommandPalette
                isOpen={paletteOpen}
                onClose={() => setPaletteOpen(false)}
                data={portfolioData}
                sections={SECTIONS}
                onSelectSection={goToSection}
                onSelectProject={setSelectedProjectId}
                onSelectSkillCategory={setSkillCategory}
                onOpenCv={() => setCvOpen(true)}
            />

            {/* Resume Preview Modal */}
            <CVModal
                isOpen={cvOpen}
                onClose={() => setCvOpen(false)}
                pdfUrl="/resume.pdf"
                fileName="Niladri_Sarkhel_CV.pdf"
            />
        </div>
    );
}
