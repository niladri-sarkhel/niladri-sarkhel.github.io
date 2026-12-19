import { useState } from "react";
import {
    AccountTree,
    Api,
    Autorenew,
    BugReport,
    CloudUpload,
    Code,
    FactCheck,
    Http,
    Hub,
    IntegrationInstructions,
    MenuBook,
    Science,
    Shield,
    Storage,
    Terminal,
    VerifiedUser,
    VpnKey,
} from "@mui/icons-material";
import { getSkillIconConfig } from "../../data/skillIcons";

const FALLBACK_ICONS = {
    database: Storage,
    api: Api,
    key: VpnKey,
    verified: VerifiedUser,
    hub: Hub,
    shield: Shield,
    tree: AccountTree,
    http: Http,
    science: Science,
    integration: IntegrationInstructions,
    check: FactCheck,
    bug: BugReport,
    sync: Autorenew,
    book: MenuBook,
    cloud: CloudUpload,
    terminal: Terminal,
    code: Code,
};

export const SkillIcon = ({ name }) => {
    const [failed, setFailed] = useState(false);
    const config = getSkillIconConfig(name);

    if (config?.src && !failed) {
        return (
            <img
                src={config.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className={`w-4 h-4 object-contain shrink-0 ${config.invert ? "invert brightness-95" : ""}`}
            />
        );
    }

    const FallbackComponent = FALLBACK_ICONS[config?.fallback] ?? Code;
    const color = config?.color ?? "var(--ctp-subtext0)";

    return (
        <FallbackComponent
            aria-hidden="true"
            className="!text-[16px] shrink-0"
            style={{ color }}
        />
    );
};
