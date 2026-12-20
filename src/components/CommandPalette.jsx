import { useEffect, useMemo, useState } from "react";
import { Close, Search } from "@mui/icons-material";

export const CommandPalette = ({
    isOpen,
    onClose,
    data,
    sections,
    onSelectSection,
    onSelectProject,
    onSelectSkillCategory,
    onOpenCv,
}) => {
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);

    const allItems = useMemo(() => {
        const sectionItems = [
            {
                id: "sec-home",
                group: "section",
                label: "/home",
                meta: "01",
                sectionIndex: 0,
                previewTitle: "/home — Overview",
                previewLines: [
                    `${data.profile.name}`,
                    `${data.profile.role} — ${data.profile.location}`,
                    "",
                    "ASCII identity banner, quick navigation index, and profile overview.",
                ],
            },
            {
                id: "sec-about",
                group: "section",
                label: "/about",
                meta: "02",
                sectionIndex: 1,
                previewTitle: "/about — Profile & Specs",
                previewLines: [
                    data.profile.bio,
                    "",
                    ...data.profile.stats.map((s) => `${s.label}: ${s.value}`),
                ],
            },
            {
                id: "sec-skills",
                group: "section",
                label: "/skills",
                meta: "03",
                sectionIndex: 2,
                previewTitle: "/skills — Technical Capabilities",
                previewLines: Object.entries(data.skills).map(
                    ([cat, items]) => `[${cat}] (${items.length}) — ${items.slice(0, 4).join(", ")}`
                ),
            },
            {
                id: "sec-projects",
                group: "section",
                label: "/projects",
                meta: "04",
                sectionIndex: 3,
                previewTitle: "/projects — Engineering Work",
                previewLines: data.projects.map(
                    (p, i) => `0${i + 1}  ${p.title} [${p.category}]`
                ),
            },
            {
                id: "sec-education",
                group: "section",
                label: "/education",
                meta: "05",
                sectionIndex: 4,
                previewTitle: "/education — Academic Background",
                previewLines: [
                    ...(Array.isArray(data.education)
                        ? data.education.map((e) => `${e.degree} (${e.period})`)
                        : []),
                    "",
                    ...(data.coursework ? data.coursework.slice(0, 4).map((c) => `› ${c}`) : []),
                    ...(data.languages
                        ? ["", `Languages: ${data.languages.map((l) => `${l.language} (${l.proficiency})`).join(" · ")}`]
                        : []),
                ],
            },
        ];

        const projectItems = data.projects.map((p) => ({
            id: `proj-${p.id}`,
            group: "project",
            label: p.title,
            meta: p.category,
            projectId: p.id,
            sectionIndex: sections.findIndex((s) => s.id === "projects"),
            previewTitle: `${p.title} — ${p.category}`,
            previewLines: [
                p.description,
                "",
                "Architecture Highlights",
                ...p.architecture.map((a) => `› ${a}`),
                "",
                `Stack: ${p.tech.join(" · ")}`,
            ],
        }));

        const skillItems = Object.entries(data.skills).map(([cat, items]) => ({
            id: `skill-${cat}`,
            group: "skills",
            label: `Skills: ${cat}`,
            meta: `${items.length} items`,
            skillCategory: cat,
            sectionIndex: sections.findIndex((s) => s.id === "skills"),
            previewTitle: `${cat} (${items.length})`,
            previewLines: items.map((s) => `› ${s}`),
        }));

        const actions = [
            {
                id: "cmd-cv",
                group: "action",
                label: "View Resume (PDF)",
                meta: "document",
                action: "cv",
                previewTitle: "Niladri_Sarkhel_CV.pdf",
                previewLines: ["Opens the full-screen resume preview with download support."],
            },
            {
                id: "cmd-github",
                group: "link",
                label: "GitHub Profile",
                meta: "external",
                href: data.profile.socials.github,
                external: true,
                previewTitle: "GitHub",
                previewLines: [data.profile.socials.github],
            },
            {
                id: "cmd-linkedin",
                group: "link",
                label: "LinkedIn Profile",
                meta: "external",
                href: data.profile.socials.linkedin,
                external: true,
                previewTitle: "LinkedIn",
                previewLines: [data.profile.socials.linkedin],
            },
            {
                id: "cmd-email",
                group: "link",
                label: "Send Email",
                meta: "contact",
                href: `mailto:${data.profile.socials.email}`,
                previewTitle: "Contact Email",
                previewLines: [data.profile.socials.email],
            },
        ];

        return [...sectionItems, ...projectItems, ...skillItems, ...actions];
    }, [data, sections]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return allItems;
        return allItems.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.meta.toLowerCase().includes(q) ||
                item.group.toLowerCase().includes(q) ||
                item.previewLines.some((line) => line.toLowerCase().includes(q))
        );
    }, [allItems, query]);

    const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;
    const activeItem = filtered[safeIndex] ?? null;

    const executeItem = (item) => {
        if (!item) return;
        if (item.action === "cv") {
            onClose();
            onOpenCv?.();
            return;
        }
        if (item.projectId) {
            onSelectProject?.(item.projectId);
        }
        if (item.skillCategory) {
            onSelectSkillCategory?.(item.skillCategory);
        }
        if (typeof item.sectionIndex === "number" && item.sectionIndex >= 0) {
            onSelectSection?.(item.sectionIndex);
            onClose();
            return;
        }
        if (item.external && item.href) {
            window.open(item.href, "_blank", "noopener,noreferrer");
            onClose();
            return;
        }
        if (item.href?.startsWith("mailto:")) {
            window.location.href = item.href;
            onClose();
        }
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                e.preventDefault();
                onClose();
                return;
            }
            if (e.key === "ArrowDown" || (e.ctrlKey && e.key === "n")) {
                e.preventDefault();
                setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
                return;
            }
            if (e.key === "ArrowUp" || (e.ctrlKey && e.key === "p")) {
                e.preventDefault();
                setSelectedIndex((prev) =>
                    filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
                );
                return;
            }
            if (e.key === "Enter" && activeItem) {
                e.preventDefault();
                executeItem(activeItem);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    });

    if (!isOpen) return null;

    const groupColor = (group) => {
        switch (group) {
            case "section":
                return "text-ctp-mauve";
            case "project":
                return "text-ctp-sapphire";
            case "skills":
                return "text-ctp-teal";
            case "action":
                return "text-ctp-peach";
            default:
                return "text-ctp-green";
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            className="fixed inset-0 z-50 bg-ctp-crust/80 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-20 px-3 sm:px-4"
            onClick={onClose}
        >
            <div
                className="relative bg-ctp-base border border-ctp-mauve w-full max-w-3xl rounded-md shadow-2xl overflow-hidden font-mono text-xs"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-ctp-mantle border-b border-ctp-surface0">
                    <span className="text-ctp-mauve font-bold flex items-center gap-2">
                        <Search className="!text-sm" />
                        Quick Search
                    </span>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-ctp-subtext0 hover:text-ctp-red transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
                        aria-label="Close search"
                    >
                        <span className="hidden sm:inline">[Esc]</span>
                        <Close className="!text-sm" />
                    </button>
                </div>

                {/* Split Search List + Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[20rem] max-h-[68vh]">
                    <div className="sm:col-span-7 flex flex-col border-b sm:border-b-0 sm:border-r border-ctp-surface0 min-h-0">
                        <div className="flex items-center px-3 py-2.5 bg-ctp-crust/60 border-b border-ctp-surface0">
                            <span className="text-ctp-mauve font-bold mr-2">›</span>
                            <input
                                type="text"
                                placeholder="Search sections, projects, skills..."
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setSelectedIndex(0);
                                }}
                                className="bg-transparent border-none outline-none text-ctp-text placeholder:text-ctp-subtext0 w-full text-xs font-mono"
                                autoFocus
                            />
                        </div>

                        <div className="px-3 py-1 text-[10px] text-ctp-subtext0 bg-ctp-mantle/60 border-b border-ctp-surface0 flex items-center gap-2">
                            <span className="text-ctp-yellow">
                                {filtered.length}/{allItems.length}
                            </span>
                            <span className="flex-1 h-px bg-ctp-surface1" aria-hidden="true" />
                            <span>{query ? `"${query}"` : "all items"}</span>
                        </div>

                        <div
                            role="listbox"
                            aria-label="Search results"
                            className="flex-1 overflow-y-auto no-scrollbar p-1.5 space-y-0.5 max-h-64 sm:max-h-72"
                        >
                            {filtered.length > 0 ? (
                                filtered.map((item, idx) => {
                                    const isSelected = idx === safeIndex;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            role="option"
                                            aria-selected={isSelected}
                                            onMouseEnter={() => setSelectedIndex(idx)}
                                            onClick={() => executeItem(item)}
                                            className={`w-full text-left flex items-center justify-between gap-2 px-2 py-1.5 rounded-xs transition-colors cursor-pointer ${isSelected
                                                ? "bg-ctp-surface0 text-ctp-text font-semibold"
                                                : "text-ctp-subtext1 hover:bg-ctp-surface0/50"
                                                }`}
                                        >
                                            <span className="flex items-center gap-2 min-w-0">
                                                <span
                                                    className={`w-2 shrink-0 font-bold ${isSelected ? "text-ctp-mauve" : "text-transparent"}`}
                                                    aria-hidden="true"
                                                >
                                                    ▌
                                                </span>
                                                <span className={`text-[10px] uppercase shrink-0 ${groupColor(item.group)}`}>
                                                    [{item.group.slice(0, 4)}]
                                                </span>
                                                <span className="truncate">{item.label}</span>
                                            </span>
                                            <span className="text-[10px] text-ctp-subtext0 shrink-0">
                                                {item.meta}
                                            </span>
                                        </button>
                                    );
                                })
                            ) : (
                                <p className="text-ctp-subtext0 text-xs p-6 text-center">
                                    No results for &quot;{query}&quot;
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Preview Pane */}
                    <div className="hidden sm:flex sm:col-span-5 flex-col bg-ctp-crust/70 p-3.5 min-h-0">
                        <div className="text-[10px] uppercase tracking-wider text-ctp-lavender font-bold pb-2 mb-2 border-b border-ctp-surface0 flex items-center justify-between">
                            <span>Preview</span>
                            {activeItem && (
                                <span className={groupColor(activeItem.group)}>
                                    {activeItem.group}
                                </span>
                            )}
                        </div>
                        {activeItem ? (
                            <div className="flex-1 overflow-y-auto no-scrollbar space-y-2">
                                <p className="text-ctp-text font-bold text-xs">
                                    {activeItem.previewTitle}
                                </p>
                                <div className="space-y-1 text-[11px] text-ctp-subtext1 leading-relaxed">
                                    {activeItem.previewLines.map((line, i) => (
                                        <p
                                            key={i}
                                            className={
                                                line.startsWith("›")
                                                    ? "text-ctp-teal"
                                                    : line === "Architecture Highlights"
                                                        ? "text-ctp-mauve font-bold pt-1"
                                                        : line === ""
                                                            ? "h-1"
                                                            : ""
                                            }
                                        >
                                            {line}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <p className="text-ctp-subtext0 text-[11px]">No item selected.</p>
                        )}
                    </div>
                </div>

                {/* Footer Hint Bar */}
                <div className="px-3.5 py-1.5 bg-ctp-mantle border-t border-ctp-surface0 flex items-center gap-4 text-[10px] text-ctp-subtext0">
                    <span>
                        <kbd className="text-ctp-mauve font-bold">↑↓</kbd> navigate
                    </span>
                    <span>
                        <kbd className="text-ctp-mauve font-bold">Enter</kbd> select
                    </span>
                    <span>
                        <kbd className="text-ctp-mauve font-bold">Esc</kbd> close
                    </span>
                </div>
            </div>
        </div>
    );
};
