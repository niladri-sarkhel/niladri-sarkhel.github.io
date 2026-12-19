import { Terminal } from "@mui/icons-material";

export const WindowTitleBar = ({ section }) => {
    const isHome = section.id === "home";
    const pathSuffix = isHome ? "~" : `~/${section.id}`;

    return (
        <div
            aria-label="Section window title bar"
            className="shrink-0 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2.5 bg-ctp-mantle border-b border-ctp-surface0 select-none font-mono"
        >
            {/* Left: Shell Icon */}
            <div className="flex items-center justify-start">
                <span
                    aria-hidden="true"
                    className="w-6 h-5 rounded-xs bg-ctp-crust border border-ctp-surface1 flex items-center justify-center text-ctp-subtext1"
                >
                    <Terminal className="!text-sm" />
                </span>
            </div>

            {/* Center: Terminal Title */}
            <div className="text-xs font-bold tracking-tight text-ctp-text truncate max-w-[60vw] sm:max-w-none">
                <span className="text-ctp-subtext1">Terminal</span>
                <span className="text-ctp-overlay1 mx-1.5">-</span>
                <span className="text-ctp-text">niladri-sarkhel</span>
                <span className="text-ctp-overlay1">@</span>
                <span className="text-ctp-sapphire">fedora</span>
                <span className="text-ctp-overlay1">:</span>
                <span className={section.color ?? "text-ctp-mauve"}>{pathSuffix}</span>
            </div>

            {/* Right: macOS-Style Window Control Buttons */}
            <div
                aria-hidden="true"
                className="flex items-center justify-end gap-2 group"
            >
                <span className="w-3 h-3 rounded-full bg-ctp-yellow/90 flex items-center justify-center text-[9px] font-bold text-ctp-crust/0 group-hover:text-ctp-crust transition-colors leading-none">
                    −
                </span>
                <span className="w-3 h-3 rounded-full bg-ctp-green/90 flex items-center justify-center text-[9px] font-bold text-ctp-crust/0 group-hover:text-ctp-crust transition-colors leading-none">
                    +
                </span>
                <span className="w-3 h-3 rounded-full bg-ctp-red/90 flex items-center justify-center text-[9px] font-bold text-ctp-crust/0 group-hover:text-ctp-crust transition-colors leading-none">
                    ×
                </span>
            </div>
        </div>
    );
};
