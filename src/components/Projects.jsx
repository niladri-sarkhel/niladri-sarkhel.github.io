import { useState } from "react";
import { GitHub, Launch } from "@mui/icons-material";
import { TuiPane } from "./TuiPane";

const SHORT_HASHES = ["e4c9a12", "9b2f7d4", "3a81e0c", "f6d24b9", "5c0e8a1"];

const ProjectInspector = ({ project, hash }) => (
    <div className="space-y-4">
        {/* Repo Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-ctp-surface0">
            <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="text-ctp-yellow font-bold">{hash}</span>
                    <span className="text-ctp-pink font-bold">(HEAD -&gt; main)</span>
                    <span className="px-1.5 py-0.5 rounded-xs bg-ctp-mauve/15 border border-ctp-mauve/30 text-ctp-mauve text-[10px] uppercase">
                        {project.category}
                    </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-ctp-text">
                    {project.title}
                </h3>
            </div>

            <div className="flex items-center gap-2 text-xs">
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-ctp-surface0 hover:bg-ctp-mauve text-ctp-text hover:text-ctp-base dark:hover:text-ctp-crust border border-ctp-surface1 transition-colors font-semibold"
                        aria-label={`${project.title} on GitHub`}
                    >
                        <GitHub className="!text-sm" />
                        <span>repo</span>
                    </a>
                )}
                {project.live && (
                    <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-ctp-green/15 hover:bg-ctp-green/25 text-ctp-text dark:text-ctp-green border border-ctp-green/40 transition-colors font-semibold"
                        aria-label={`${project.title} live demo`}
                    >
                        <Launch className="!text-sm text-ctp-green" />
                        <span>live</span>
                    </a>
                )}
            </div>
        </div>

        {/* Commit / README Summary */}
        <p className="text-xs sm:text-sm text-ctp-subtext1 leading-relaxed">
            {project.description}
        </p>

        {/* lazygit Diff Box: Architecture Highlights */}
        <div className="bg-ctp-crust border border-ctp-surface0 rounded-sm overflow-hidden text-xs">
            <div className="px-3 py-1.5 bg-ctp-mantle border-b border-ctp-surface0 flex items-center justify-between text-[11px]">
                <span className="text-ctp-sapphire font-bold">
                    diff --git a/{project.id}/architecture.md b/{project.id}/architecture.md
                </span>
                <span className="text-ctp-green font-bold shrink-0 ml-2">
                    +{project.architecture.length}
                </span>
            </div>
            <div className="p-3 space-y-1.5">
                <div className="text-[11px] text-ctp-lavender">
                    @@ -0,0 +1,{project.architecture.length} @@ Architecture Highlights
                </div>
                <ul className="space-y-1">
                    {project.architecture.map((item, idx) => (
                        <li
                            key={idx}
                            className="flex items-start gap-2 px-1.5 py-0.5 rounded-xs bg-ctp-green/8 text-ctp-text"
                        >
                            <span className="text-ctp-overlay0 select-none w-4 text-right shrink-0">
                                {idx + 1}
                            </span>
                            <span className="text-ctp-green font-bold shrink-0">+</span>
                            <span className="text-ctp-subtext1">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {/* Dependencies / Stack */}
        <div className="space-y-2">
            <span className="text-[11px] text-ctp-subtext0 block">
                <span className="text-ctp-mauve">$</span> deps --list ({project.tech.length})
            </span>
            <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                    <span
                        key={t}
                        className="bg-ctp-surface0/80 text-ctp-text text-[11px] px-2 py-0.5 rounded-xs border border-ctp-surface1"
                    >
                        <span className="text-ctp-teal mr-1">▪</span>
                        {t}
                    </span>
                ))}
            </div>
        </div>
    </div>
);

export const Projects = ({ projects, selectedProjectId, onSelectProject }) => {
    const [viewMode, setViewMode] = useState("split");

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
        <section id="projects" className="py-6 px-4 sm:px-6 font-mono">
            <TuiPane
                title="[3] ~/projects — lazygit"
                rightLabel={
                    <span className="inline-flex items-center gap-2">
                        <span>{activeIndex + 1} of {projects.length}</span>
                        <button
                            type="button"
                            onClick={() => setViewMode((v) => (v === "split" ? "all" : "split"))}
                            className="text-ctp-mauve hover:text-ctp-pink font-bold cursor-pointer"
                            title="Toggle split inspector or expand all projects"
                        >
                            [{viewMode === "split" ? "expand all" : "split view"}]
                        </button>
                    </span>
                }
                accent="sapphire"
                className="p-4 sm:p-5 pt-6"
            >
                {viewMode === "split" ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        {/* Left Pane: lazygit Repository / Commit List */}
                        <TuiPane
                            title="repositories"
                            rightLabel="↑/↓ select"
                            accent="lavender"
                            bg="bg-ctp-crust/80"
                            labelBg="bg-ctp-mantle"
                            className="lg:col-span-5 p-3 pt-4 flex flex-col justify-between gap-3"
                        >
                            <div role="listbox" aria-label="Projects list" className="space-y-1">
                                {projects.map((project, idx) => {
                                    const isSelected = project.id === activeProject.id;
                                    const hash = SHORT_HASHES[idx % SHORT_HASHES.length];
                                    return (
                                        <button
                                            key={project.id}
                                            type="button"
                                            role="option"
                                            aria-selected={isSelected}
                                            onClick={() => onSelectProject?.(project.id)}
                                            className={`w-full text-left px-2.5 py-2 rounded-xs border transition-colors cursor-pointer ${isSelected
                                                ? "bg-ctp-surface0 border-ctp-mauve text-ctp-text"
                                                : "border-transparent hover:bg-ctp-surface0/50 text-ctp-subtext1"
                                                }`}
                                        >
                                            <div className="flex items-center justify-between gap-2 text-xs">
                                                <span className="flex items-center gap-2 min-w-0">
                                                    <span
                                                        className={`font-bold shrink-0 ${isSelected ? "text-ctp-mauve" : "text-ctp-overlay0"}`}
                                                        aria-hidden="true"
                                                    >
                                                        {isSelected ? "▌" : " "}
                                                    </span>
                                                    <span className="text-[10px] text-ctp-yellow shrink-0">
                                                        {hash}
                                                    </span>
                                                    <span className={`truncate ${isSelected ? "font-bold text-ctp-text" : ""}`}>
                                                        {project.title}
                                                    </span>
                                                </span>
                                                <span className="text-[10px] text-ctp-subtext0 shrink-0">
                                                    {isSelected ? "▸" : `0${idx + 1}`}
                                                </span>
                                            </div>
                                            <div className="pl-4 mt-1 flex items-center justify-between text-[10px] text-ctp-subtext0">
                                                <span className="text-ctp-sapphire">{project.category}</span>
                                                <span>{project.tech.length} deps</span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Prev / Next Controls */}
                            <div className="pt-2 border-t border-ctp-surface0 flex items-center justify-between text-[11px]">
                                <button
                                    type="button"
                                    onClick={() => stepProject(-1)}
                                    className="px-2 py-0.5 rounded-xs bg-ctp-surface0 hover:bg-ctp-surface1 text-ctp-text cursor-pointer transition-colors"
                                >
                                    ← prev
                                </button>
                                <span className="text-ctp-subtext0 text-[10px]">
                                    {activeProject.id}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => stepProject(1)}
                                    className="px-2 py-0.5 rounded-xs bg-ctp-surface0 hover:bg-ctp-surface1 text-ctp-text cursor-pointer transition-colors"
                                >
                                    next →
                                </button>
                            </div>
                        </TuiPane>

                        {/* Right Pane: lazygit Diff & Details Inspector */}
                        <TuiPane
                            title={`inspector — ${activeProject.id}`}
                            rightLabel="patch view"
                            accent="mauve"
                            active
                            bg="bg-ctp-base/95"
                            labelBg="bg-ctp-mantle"
                            className="lg:col-span-7 p-4 sm:p-5 pt-5"
                        >
                            <ProjectInspector
                                project={activeProject}
                                hash={SHORT_HASHES[activeIndex % SHORT_HASHES.length]}
                            />
                        </TuiPane>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {projects.map((project, idx) => (
                            <TuiPane
                                key={project.id}
                                title={`0${idx + 1} · ${project.id}`}
                                rightLabel={project.category}
                                accent={idx % 2 === 0 ? "mauve" : "sapphire"}
                                bg="bg-ctp-base/95"
                                labelBg="bg-ctp-mantle"
                                className="p-4 sm:p-5 pt-5"
                            >
                                <ProjectInspector
                                    project={project}
                                    hash={SHORT_HASHES[idx % SHORT_HASHES.length]}
                                />
                            </TuiPane>
                        ))}
                    </div>
                )}
            </TuiPane>
        </section>
    );
};
