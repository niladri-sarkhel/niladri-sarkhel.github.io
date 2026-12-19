import { GitHub, Launch } from "@mui/icons-material";
import { SectionHeader, TuiPane } from "./TuiPane";

const PROJECTS_ASCII = [
    "██████╗ ██████╗  ██████╗      ██╗███████╗ ██████╗████████╗███████╗",
    "██╔══██╗██╔══██╗██╔═══██╗     ██║██╔════╝██╔════╝╚══██╔══╝██╔════╝",
    "██████╔╝██████╔╝██║   ██║     ██║█████╗  ██║        ██║   ███████╗",
    "██╔═══╝ ██╔══██╗██║   ██║██╗  ██║██╔══╝  ██║        ██║   ╚════██║",
    "██║     ██║  ██║╚██████╔╝╚█████╔╝███████╗╚██████╗   ██║   ███████║",
    "╚═╝     ╚═╝  ╚═╝ ╚═════╝  ╚════╝ ╚══════╝ ╚═════╝   ╚═╝   ╚══════╝",
].join("\n");

export const Projects = ({ projects, selectedProjectId, onSelectProject }) => {
    const activeIndex = Math.max(
        0,
        projects.findIndex((p) => p.id === selectedProjectId)
    );
    const activeProject = projects[activeIndex] ?? projects[0];

    const stepProject = (delta) => {
        const nextIdx = (activeIndex + delta + projects.length) % projects.length;
        onSelectProject?.(projects[nextIdx].id);
    };

    return (
        <section aria-label="Projects" className="w-full min-h-full flex flex-col gap-4 font-mono">
            <SectionHeader ascii={PROJECTS_ASCII} />

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left Pane: Project Index List */}
                <TuiPane
                    title="projects"
                    rightLabel={`${projects.length} total`}
                    accent="lavender"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-5 p-4 pt-6 flex flex-col justify-between gap-4 animate-stagger-1"
                >
                    <div role="listbox" aria-label="Projects list" className="space-y-1.5">
                        {projects.map((project, idx) => {
                            const isSelected = project.id === activeProject.id;
                            return (
                                <button
                                    key={project.id}
                                    type="button"
                                    role="option"
                                    aria-selected={isSelected}
                                    onClick={() => onSelectProject?.(project.id)}
                                    className={`w-full text-left px-3 py-3 rounded-sm transition-all duration-150 cursor-pointer ${isSelected
                                        ? "bg-ctp-surface0/85 text-ctp-text"
                                        : "bg-transparent hover:bg-ctp-surface0/40 text-ctp-subtext1 hover:translate-x-0.5"
                                        }`}
                                >
                                    <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                                        <span className="flex items-center gap-2 min-w-0">
                                            <span
                                                className={`font-bold shrink-0 ${isSelected ? "text-ctp-mauve" : "text-transparent"}`}
                                                aria-hidden="true"
                                            >
                                                ▌
                                            </span>
                                            <span className="text-[11px] text-ctp-mauve shrink-0 font-bold">
                                                0{idx + 1}
                                            </span>
                                            <span className={`truncate ${isSelected ? "font-bold text-ctp-text" : ""}`}>
                                                {project.title}
                                            </span>
                                        </span>
                                        <span className="text-xs text-ctp-mauve shrink-0">
                                            {isSelected ? "▸" : ""}
                                        </span>
                                    </div>
                                    <div className="pl-5 mt-1 flex items-center justify-between text-[11px] text-ctp-subtext0">
                                        <span className="text-ctp-sapphire">{project.category}</span>
                                        <span>{project.tech.length} tech</span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div className="pt-3 border-t border-ctp-surface0 flex items-center justify-between text-xs">
                        <button
                            type="button"
                            onClick={() => stepProject(-1)}
                            className="px-3 py-1.5 rounded-sm bg-ctp-surface0/70 hover:bg-ctp-surface1 text-ctp-text cursor-pointer transition-colors"
                        >
                            ← Prev
                        </button>
                        <span className="text-ctp-subtext0 text-[11px]">
                            0{activeIndex + 1} / 0{projects.length}
                        </span>
                        <button
                            type="button"
                            onClick={() => stepProject(1)}
                            className="px-3 py-1.5 rounded-sm bg-ctp-surface0/70 hover:bg-ctp-surface1 text-ctp-text cursor-pointer transition-colors"
                        >
                            Next →
                        </button>
                    </div>
                </TuiPane>

                {/* Right Pane: Active Project Details */}
                <TuiPane
                    title="details"
                    rightLabel={activeProject.category}
                    accent="mauve"
                    bg="bg-ctp-mantle/80"
                    labelBg="bg-ctp-base"
                    className="lg:col-span-7 p-6 sm:p-7 pt-7 flex flex-col justify-between gap-5 animate-stagger-2"
                >
                    <div key={activeProject.id} className="space-y-5 flex-1 flex flex-col justify-between animate-detail-in">
                        <div className="space-y-5">
                            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-ctp-surface0">
                                <div>
                                    <span className="inline-block px-2 py-0.5 rounded-xs bg-ctp-surface0 text-ctp-mauve text-[10px] uppercase tracking-wider mb-2">
                                        {activeProject.category}
                                    </span>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-ctp-text">
                                        {activeProject.title}
                                    </h3>
                                </div>

                                <div className="flex items-center gap-2 text-xs">
                                    {activeProject.github && (
                                        <a
                                            href={activeProject.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ctp-surface0 hover:bg-ctp-mauve text-ctp-text hover:text-ctp-crust transition-colors font-semibold"
                                            aria-label={`${activeProject.title} on GitHub`}
                                        >
                                            <GitHub className="!text-sm" />
                                            <span>GitHub</span>
                                        </a>
                                    )}
                                    {activeProject.live && (
                                        <a
                                            href={activeProject.live}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ctp-surface0 hover:bg-ctp-green text-ctp-green hover:text-ctp-crust transition-colors font-semibold"
                                            aria-label={`${activeProject.title} live demo`}
                                        >
                                            <Launch className="!text-sm" />
                                            <span>Live</span>
                                        </a>
                                    )}
                                </div>
                            </div>

                            <p className="text-sm text-ctp-subtext1 leading-relaxed">
                                {activeProject.description}
                            </p>

                            {/* Architecture Highlights */}
                            <div className="bg-ctp-crust/75 border border-ctp-surface0 rounded-sm p-4 space-y-2.5 text-xs sm:text-[13px]">
                                <span className="text-xs font-bold text-ctp-mauve block">
                                    Architecture Highlights
                                </span>
                                <ul className="space-y-2">
                                    {activeProject.architecture.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-2.5 text-ctp-subtext1"
                                        >
                                            <span className="text-ctp-pink font-bold shrink-0">›</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="pt-4 border-t border-ctp-surface0 flex flex-wrap gap-2">
                            {activeProject.tech.map((t) => (
                                <span
                                    key={t}
                                    className="bg-ctp-crust/80 text-ctp-text text-xs px-2.5 py-1 rounded-xs border border-ctp-surface0"
                                >
                                    <span className="text-ctp-teal mr-1.5">▪</span>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </TuiPane>
            </div>
        </section>
    );
};
