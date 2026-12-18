import { useEffect, useState } from "react";

export const ProgressBar = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const currentScroll = window.scrollY;
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

            if (scrollHeight > 0) {
                setScrollProgress((currentScroll / scrollHeight) * 100);
            }
        };

        window.addEventListener("scroll", updateScrollProgress, { passive: true });
        updateScrollProgress();

        return () => window.removeEventListener("scroll", updateScrollProgress);
    }, []);

    return (
        <div className="w-full bg-ctp-surface0/60 h-[2px] overflow-hidden">
            <div
                className="bg-gradient-to-r from-ctp-mauve via-ctp-pink to-ctp-lavender h-full transition-all duration-75 ease-out"
                style={{ width: `${scrollProgress}%` }}
            />
        </div>
    );
};
