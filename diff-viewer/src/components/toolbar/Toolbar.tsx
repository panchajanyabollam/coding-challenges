import { useState } from "react";
import type { DiffStats } from "../../hooks/useDiff";
import { LANGUAGES } from "../../utils/languages";
import "./Toolbar.css";

export type ViewMode = "split" | "unified";
export type AppMode = "edit" | "diff";

interface ToolbarProps {
    mode: AppMode;
    language: string;
    onLanguageChange: (language: string) => void;
    ignoreWhitespace: boolean;
    onIgnoreWhitespaceChange: (value: boolean) => void;
    onCompare: () => void;
    onSwap: () => void;
    onClear: () => void;
    onBackToEdit: () => void;
    viewMode: ViewMode;
    onViewModeChange: (mode: ViewMode) => void;
    onCopy: () => Promise<boolean>;
    onExport: () => void;
    stats: DiffStats;
}

function Toolbar({
    mode,
    language,
    onLanguageChange,
    ignoreWhitespace,
    onIgnoreWhitespaceChange,
    onCompare,
    onSwap,
    onClear,
    onBackToEdit,
    viewMode,
    onViewModeChange,
    onCopy,
    onExport,
    stats,
}: ToolbarProps) {

    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        const ok = await onCopy();
        if (ok) {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    return (
        <header className="toolbar">
            <div className="toolbar__brand">
                <span className="toolbar__title">Diff Viewer</span>
            </div>

            <div className="toolbar__controls">
                <select
                    className="toolbar__select"
                    value={language}
                    onChange={(e) => onLanguageChange(e.target.value)}
                    aria-label="Language"
                >
                    {LANGUAGES.map((lang) => (
                        <option key={lang.id} value={lang.id}>
                            {lang.label}
                        </option>
                    ))}
                </select>

                {mode === "edit" && (
                    <>
                        <label className="toolbar__checkbox">
                            <input
                                type="checkbox"
                                checked={ignoreWhitespace}
                                onChange={(e) => onIgnoreWhitespaceChange(e.target.checked)}
                            />
                            Ignore whitespace
                        </label>

                        <button className="btn btn--ghost" onClick={onSwap} title="Swap left and right">
                            Swap
                        </button>
                        <button className="btn btn--ghost" onClick={onClear} title="Clear both editors">
                            Clear
                        </button>
                        <button className="btn btn--primary" onClick={onCompare}>
                            Compare
                        </button>
                    </>
                )}

                {mode === "diff" && (
                    <>
                        <div className="toolbar__stats">
                            <span className="stat stat--add">+{stats.additions}</span>
                            <span className="stat stat--mod">~{stats.modifications}</span>
                            <span className="stat stat--del">-{stats.deletions}</span>
                        </div>

                        <div className="toolbar__view-toggle" role="group" aria-label="View mode">
                            <button
                                className={`btn btn--toggle ${viewMode === "split" ? "is-active" : ""}`}
                                onClick={() => onViewModeChange("split")}
                            >
                                Split
                            </button>
                            <button
                                className={`btn btn--toggle ${viewMode === "unified" ? "is-active" : ""}`}
                                onClick={() => onViewModeChange("unified")}
                            >
                                Unified
                            </button>
                        </div>

                        <button className="btn btn--ghost" onClick={handleCopy}>
                            {copied ? "Copied!" : "Copy diff"}
                        </button>
                        <button className="btn btn--ghost" onClick={onExport}>
                            Export
                        </button>
                        <button className="btn btn--primary" onClick={onBackToEdit}>
                            Edit
                        </button>
                    </>
                )}
            </div>
        </header>
    );
}

export default Toolbar;
