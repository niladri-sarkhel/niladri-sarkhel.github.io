export const Footer = ({ profile }) => {
    return (
        <footer className="pt-6 pb-14 px-4 sm:px-6 text-center font-mono text-xs text-ctp-subtext0">
            <div className="border-t border-ctp-surface0 pt-5 space-y-1.5">
                <p className="text-[11px] text-ctp-overlay1">
                    -- EOF -- <span className="text-ctp-mauve">:wq</span>
                </p>
                <p className="text-ctp-subtext1">
                    {profile.name} — React · Tailwind CSS v4 · Catppuccin TUI
                </p>
                <p className="text-[11px] text-ctp-subtext0">
                    Hosted on GitHub Pages · Press <kbd className="text-ctp-mauve font-bold">/</kbd> for fzf
                </p>
            </div>
        </footer>
    );
};
