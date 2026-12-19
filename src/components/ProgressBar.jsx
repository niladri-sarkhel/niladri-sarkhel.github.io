export const ProgressBar = ({ progress = 20 }) => {
    return (
        <div className="w-full bg-ctp-surface0/60 h-[2px] overflow-hidden">
            <div
                className="bg-gradient-to-r from-ctp-mauve via-ctp-pink to-ctp-lavender h-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
};
