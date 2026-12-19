import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Close, Download, OpenInNew, Description } from "@mui/icons-material";

export const CVModal = ({
    isOpen,
    onClose,
    pdfUrl = "/resume.pdf",
    fileName = "Niladri_Sarkhel_CV.pdf",
}) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                e.preventDefault();
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`Document preview: ${fileName}`}
            className="fixed inset-0 z-50 flex flex-col bg-ctp-crust/90 backdrop-blur-md font-mono"
            onClick={onClose}
        >
            {/* Top Toolbar */}
            <div
                className="flex items-center justify-between px-4 py-2.5 bg-ctp-mantle border-b border-ctp-surface1 text-ctp-text select-none shrink-0 gap-3"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center gap-2.5 min-w-0">
                    <span className="p-1.5 rounded-sm bg-ctp-green/15 text-ctp-green flex items-center justify-center shrink-0">
                        <Description className="!text-base" />
                    </span>
                    <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-bold text-ctp-text truncate">
                            {fileName}
                        </h3>
                        <p className="text-[10px] text-ctp-subtext0 hidden sm:block">
                            Resume Preview
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-xs">
                    <a
                        href={pdfUrl}
                        download={fileName}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-ctp-crust bg-ctp-mauve hover:bg-ctp-lavender rounded-xs transition-colors"
                        title="Download PDF"
                    >
                        <Download className="!text-sm" />
                        <span className="hidden sm:inline">Download</span>
                    </a>

                    <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-ctp-subtext1 hover:text-ctp-text bg-ctp-surface0 hover:bg-ctp-surface1 rounded-xs transition-colors"
                        title="Open in new tab"
                    >
                        <OpenInNew className="!text-sm" />
                        <span className="hidden md:inline">New Tab</span>
                    </a>

                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-ctp-subtext1 hover:text-ctp-red bg-ctp-surface0 hover:bg-ctp-surface1 rounded-xs transition-colors cursor-pointer"
                        title="Close preview"
                        aria-label="Close preview"
                    >
                        <Close className="!text-sm" />
                    </button>
                </div>
            </div>

            {/* Viewport Container */}
            <div
                className="flex-1 min-h-0 w-full p-2 sm:p-4 flex justify-center items-center"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="w-full h-full max-w-5xl bg-ctp-base rounded-md overflow-hidden border border-ctp-surface1 shadow-2xl">
                    <iframe
                        src={pdfUrl}
                        className="w-full h-full border-none"
                        title="CV Preview"
                    />
                </div>
            </div>
        </div>,
        document.body
    );
};
