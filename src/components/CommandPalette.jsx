import { useEffect, useMemo, useState } from "react";
import { Close } from "@mui/icons-material";
import { useTheme } from "../context/ThemeContext";

export const CommandPalette = ({
    isOpen,
    onClose,
    data,
    onSelectProject,
    onSelectSkillCategory,
    onOpenCv,
}) => {
    const { darkMode, toggleTheme } = useTheme();
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);

    const allItems = useMemo(() => {
        const sections = [
            {
                id: "sec-home",
                group: "section",
                label: "/home",
                meta: "dashboard.nvim",
                href: "#home",
                previewTitle: "~/home — ASCII Dashboard",
                previewLines: [
                    `host: ${data.profile.name}`,
                    `role: ${data.profile.role}`,
                    `loc:  ${data.profile.location}`,
                    "",
                    "ASCII startup banner, quick keymap launcher, and Catppuccin palette.",
                ],
            },
            {
                id: "sec-about",
                group: "section",
                label: "/about",
                meta: "README.md + btop",
                href: "#about",
                previewTitle: "~/about — Profile & System Info",
                previewLines: [
                    data.profile.bio,
                    "",
                    ...data.profile.stats.map((s) => `${s.label}: ${s.value}`),
                ],
            },
            {
                id: "sec-projects",
                group: "section",
                label: "/projects",
                meta: `lazygit (${data.projects.length})`,
                href: "#projects",
                previewTitle: "~/projects — Interactive Split Inspector",
                previewLines: data.projects.map((p, i) => `0${i + 1}  ${p.title} [${p.category}]`),
            },
            {
                id: "sec-skills",
                group: "section",
                label: "/skills",
                meta: `btop (${Object.keys(data.skills).length} groups)`,
                href: "#skills",
                previewTitle: "~/skills — Technical Capabilities",
                previewLines: Object.entries(data.skills).map(
                    ([cat, items]) => `[${cat}] (${items.length}) — ${items.slice(0, 4).join(", ")}`
                ),
            },
            {
                id: "sec-education",
                group: "section",
                label: "/education",
                meta: "git log --graph",
                href: "#education",
                previewTitle: "~/education — Academic Log",
                previewLines: [
                    data.education.degree,
                    `${data.education.institution} — ${data.education.location}`,
                    `period: ${data.education.period}`,
                    "",
                    ...data.education.focus.map((f) => `• ${f}`),
                ],
            },
        ];

        const projectItems = data.projects.map((p) => ({
            id: `proj-${p.id}`,
            group: "project",
            label: `project: ${p.title}`,
            meta: p.category,
            projectId: p.id,
            href: "#projects",
            previewTitle: `${p.id} — ${p.category}`,
            previewLines: [
                p.description,
                "",
                "// Architecture",
                ...p.architecture.map((a) => `+ ${a}`),
                "",
                `stack: ${p.tech.join(" · ")}`,
            ],
        }));

        const skillItems = Object.entries(data.skills).map(([cat, items]) => ({
            id: `skill-${cat}`,
            group: "skills",
            label: `skills: ${cat}`,
            meta: `${items.length} pkgs`,
            skillCategory: cat,
            href: "#skills",
            previewTitle: `[${cat}] — ${items.length} packages`,
            previewLines: items.map((s) => `▪ ${s}`),
        }));

        const commands = [
            {
                id: "cmd-cv",
                group: "action",
                label: "open: Niladri_Sarkhel_CV.pdf",
                meta: "zathura",
                action: "cv",
                previewTitle: "Document Preview — /resume.pdf",
                previewLines: [
                    "Opens the fullscreen TUI PDF previewer for Niladri_Sarkhel_CV.pdf.",
                    "Shortcut: press [r] anytime in NORMAL mode.",
                ],
            },
            {
                id: "cmd-theme",
                group: "action",
                label: `theme: Switch to Catppuccin ${darkMode ? "Latte" : "Mocha"}`,
                meta: darkMode ? "light" : "dark",
                action: "theme",
                previewTitle: "Catppuccin Palette Switch",
                previewLines: [
                    `current: Catppuccin ${darkMode ? "Mocha (dark)" : "Latte (light)"}`,
                    `target:  Catppuccin ${darkMode ? "Latte (light)" : "Mocha (dark)"}`,
                    "",
                    "Shortcut: press [t] anytime in NORMAL mode.",
                ],
            },
            {
                id: "cmd-github",
                group: "link",
                label: "open: GitHub Profile",
                meta: "external",
                href: data.profile.socials.github,
                external: true,
                previewTitle: "External Link — GitHub",
                previewLines: [data.profile.socials.github, "", "Opens in a new browser tab."],
            },
            {
                id: "cmd-linkedin",
                group: "link",
                label: "open: LinkedIn Profile",
                meta: "external",
                href: data.profile.socials.linkedin,
                external: true,
                previewTitle: "External Link — LinkedIn",
                previewLines: [data.profile.socials.linkedin, "", "Opens in a new browser tab."],
            },
            {
                id: "cmd-email",
                group: "link",
                label: "mail: Contact Niladri",
                meta: "mailto",
                href: `mailto:${data.profile.socials.email}`,
                previewTitle: "Direct Email",
                previewLines: [data.profile.socials.email],
            },
        ];

        return [...sections, ...projectItems, ...skillItems, ...commands];
    }, [data, darkMode]);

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
        if (item.action === "theme") {
            toggleTheme();
            onClose();
            return;
        }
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
        if (item.external && item.href) {
            window.open(item.href, "_blank", "noopener,noreferrer");
            onClose();
            return;
        }
        if (item.href?.startsWith("mailto:")) {
            window.location.href = item.href;
            onClose();
            return;
        }
        if (item.href?.startsWith("#")) {
            const target = document.querySelector(item.href);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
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
            if (e.key === "ArrowDown" || (e.ctrlKey && (e.key === "j" || e.key === "n"))) {
                e.preventDefault();
                setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
                return;
            }
            if (e.key === "ArrowUp" || (e.ctrlKey && (e.key === "k" || e.key === "p"))) {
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
            aria-label="fzf fuzzy finder"
            className="fixed inset-0 z-50 bg-ctp-crust/80 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-20 px-3 sm:px-4"
            onClick={onClose}
        >
            <div
                className="relative bg-ctp-base border border-ctp-mauve w-full max-w-3xl rounded-md shadow-2xl overflow-hidden font-mono text-xs"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Top TUI Header */}
                <div className="flex items-center justify-between px-3 py-2 bg-ctp-mantle border-b border-ctp-surface0">
                    <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded-xs bg-ctp-peach text-ctp-base dark:text-ctp-crust font-bold text-[10px]">
                            FZF
                        </span>
                        <span className="text-ctp-text font-bold">
                            fzf --preview --layout=reverse
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-ctp-subtext0 hover:text-ctp-red transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
                        aria-label="Close fuzzy finder"
                    >
                        <span className="hidden sm:inline">[esc]</span>
                        <Close className="!text-sm" />
                    </button>
                </div>

                {/* Split fzf Body: Left List + Right Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[21rem] max-h-[70vh]">
                    {/* Left: Prompt + Match List */}
                    <div className="sm:col-span-7 flex flex-col border-b sm:border-b-0 sm:border-r border-ctp-surface0 min-h-0">
                        {/* Input Prompt */}
                        <div className="flex items-center px-3 py-2.5 bg-ctp-crust/60 border-b border-ctp-surface0">
                            <span className="text-ctp-pink font-bold mr-2">❯</span>
                            <input
                                type="text"
                                placeholder="fuzzy search sections, projects, skills, actions..."
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setSelectedIndex(0);
                                }}
                                className="bg-transparent border-none outline-none text-ctp-text placeholder:text-ctp-subtext0 w-full text-xs font-mono"
                                autoFocus
                            />
                        </div>

                        {/* fzf Counter Bar */}
                        <div className="px-3 py-1 text-[10px] text-ctp-yellow bg-ctp-mantle/60 border-b border-ctp-surface0 flex items-center gap-2">
                            <span>
                                {filtered.length}/{allItems.length}
                            </span>
                            <span className="flex-1 h-px bg-ctp-surface1" aria-hidden="true" />
                            <span className="text-ctp-subtext0">
                                {query ? `filter: "${query}"` : "all entries"}
                            </span>
                        </div>

                        {/* Scrollable Results */}
                        <div
                            role="listbox"
                            aria-label="Matching commands"
                            className="flex-1 overflow-y-auto p-1.5 space-y-0.5 max-h-64 sm:max-h-72"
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
                                                    className={`w-2 shrink-0 font-bold ${isSelected ? "text-ctp-pink" : "text-transparent"}`}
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
                                    0 matches for &quot;{query}&quot;
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Right: Live Preview Pane */}
                    <div className="hidden sm:flex sm:col-span-5 flex-col bg-ctp-crust/70 p-3 min-h-0">
                        <div className="text-[10px] uppercase tracking-wider text-ctp-lavender font-bold pb-2 mb-2 border-b border-ctp-surface0 flex items-center justify-between">
                            <span>─ preview ─</span>
                            {activeItem && (
                                <span className={groupColor(activeItem.group)}>
                                    {activeItem.group}
                                </span>
                            )}
                        </div>
                        {activeItem ? (
                            <div className="flex-1 overflow-y-auto space-y-2">
                                <p className="text-ctp-text font-bold text-xs">
                                    {activeItem.previewTitle}
                                </p>
                                <div className="space-y-1 text-[11px] text-ctp-subtext1 leading-relaxed">
                                    {activeItem.previewLines.map((line, i) => (
                                        <p
                                            key={i}
                                            className={
                                                line.startsWith("+")
                                                    ? "text-ctp-green"
                                                    : line.startsWith("//")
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

                {/* Bottom Key Legend */}
                <div className="px-3 py-1.5 bg-ctp-mantle border-t border-ctp-surface0 flex flex-wrap items-center justify-between gap-2 text-[10px] text-ctp-subtext0">
                    <div className="flex items-center gap-3">
                        <span>
                            <kbd className="text-ctp-mauve font-bold">↑↓ / ^j^k</kbd> navigate
                        </span>
                        <span>
                            <kbd className="text-ctp-mauve font-bold">↵</kbd> select
                        </span>
                        <span>
                            <kbd className="text-ctp-mauve font-bold">esc</kbd> close
                        </span>
                    </div>
                    <span className="text-ctp-subtext0">catppuccin {darkMode ? "mocha" : "latte"}</span>
                </div>
            </div>
        </div>
    );
};
