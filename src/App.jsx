import { useEffect, useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { portfolioData } from "#data";

import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { CommandPalette } from "./components/CommandPalette";
import { CVModal } from "./components/CVModal";
import { Footer } from "./components/Footer";
import { StatusLine } from "./components/StatusLine";
import { AuroraBackground } from "./components/AuroraBackground";

const SECTION_IDS = ["home", "about", "projects", "skills", "education"];

function MainLayout() {
    const { toggleTheme } = useTheme();
    const [activeSection, setActiveSection] = useState("home");
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [cvOpen, setCvOpen] = useState(false);
    const [selectedProjectId, setSelectedProjectId] = useState(
        portfolioData.projects[0]?.id ?? ""
    );
    const [skillCategory, setSkillCategory] = useState("All");

    const mode = paletteOpen ? "FZF" : cvOpen ? "PDF" : "NORMAL";

    // Scroll spy across TUI sections
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                root: null,
                rootMargin: "-20% 0px -60% 0px",
                threshold: 0,
            }
        );

        SECTION_IDS.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    // Vim / TUI global keyboard navigation
    useEffect(() => {
        const jumpTo = (id) => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: "smooth" });
        };

        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setCvOpen(false);
                setPaletteOpen((prev) => !prev);
                return;
            }

            // Skip single-key shortcuts when typing or when an overlay is open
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
                jumpTo(SECTION_IDS[Number(e.key) - 1]);
            } else if (e.key === "t") {
                toggleTheme();
            } else if (e.key === "r") {
                setCvOpen(true);
            } else if (e.key === "j") {
                window.scrollBy({ top: 140, behavior: "smooth" });
            } else if (e.key === "k") {
                window.scrollBy({ top: -140, behavior: "smooth" });
            } else if (e.key === "G") {
                window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
            } else if (e.key === "g") {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [paletteOpen, cvOpen, toggleTheme]);

    return (
        <div className="relative min-h-screen bg-ctp-crust text-ctp-text font-mono transition-colors duration-200">
            <AuroraBackground />

            {/* Top Bufferline / Tmux Header */}
            <Navbar
                activeSection={activeSection}
                mode={mode}
                onOpenCommandPalette={() => {
                    setCvOpen(false);
                    setPaletteOpen(true);
                }}
                onOpenCv={() => {
                    setPaletteOpen(false);
                    setCvOpen(true);
                }}
            />

            {/* Centered TUI Workspace Frame */}
            <div className="relative z-10 max-w-6xl mx-auto min-h-screen pt-14 bg-ctp-base/95 border-x border-ctp-surface1 shadow-2xl flex flex-col transition-colors duration-200">
                <main className="flex-1">
                    <Home
                        data={portfolioData.profile}
                        projectCount={portfolioData.projects.length}
                        onOpenCommandPalette={() => setPaletteOpen(true)}
                        onOpenCv={() => setCvOpen(true)}
                    />
                    <Hero data={portfolioData.profile} />
                    <Projects
                        projects={portfolioData.projects}
                        selectedProjectId={selectedProjectId}
                        onSelectProject={setSelectedProjectId}
                    />
                    <Skills
                        skills={portfolioData.skills}
                        activeCategory={skillCategory}
                        onSelectCategory={setSkillCategory}
                    />
                    <Education education={portfolioData.education} />
                </main>

                <Footer profile={portfolioData.profile} />
            </div>

            {/* Bottom Neovim Lualine Statusbar */}
            <StatusLine activeSection={activeSection} mode={mode} />

            {/* fzf Fuzzy Finder Overlay */}
            <CommandPalette
                isOpen={paletteOpen}
                onClose={() => setPaletteOpen(false)}
                data={portfolioData}
                onSelectProject={setSelectedProjectId}
                onSelectSkillCategory={setSkillCategory}
                onOpenCv={() => setCvOpen(true)}
            />

            {/* zathura TUI Resume Modal */}
            <CVModal
                isOpen={cvOpen}
                onClose={() => setCvOpen(false)}
                pdfUrl="/resume.pdf"
                fileName="Niladri_Sarkhel_CV.pdf"
            />
        </div>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <MainLayout />
        </ThemeProvider>
    );
}
