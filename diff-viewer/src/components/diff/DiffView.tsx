import { useMemo } from "react";
import type { ReactNode } from "react";
import type { DiffLine } from "../../models/DiffLine";
import { computeWordDiff, type WordDiff, type WordSegment } from "../../utils/wordDiff";
import "./DiffView.css";

interface DiffViewProps {
    diffLines: DiffLine[];
    viewMode: "split" | "unified";
}

function WordSegments({ segments }: { segments: WordSegment[] }) {
    return (
        <>
            {segments.map((seg, i) => (
                <span key={i} className={seg.type !== "equal" ? `word-${seg.type}` : undefined}>
                    {seg.text}
                </span>
            ))}
        </>
    );
}

function DiffView({ diffLines, viewMode }: DiffViewProps) {

    const wordDiffs = useMemo<(WordDiff | null)[]>(() => {
        return diffLines.map((line) =>
            line.type === "modify" && line.left && line.right
                ? computeWordDiff(line.left.raw, line.right.raw)
                : null
        );
    }, [diffLines]);

    if (diffLines.length === 0) {
        return <div className="diff-empty">No differences to show — the two sides are identical.</div>;
    }

    if (viewMode === "unified") {
        return (
            <div className="diff-view diff-unified">
                {diffLines.map((line, i) => {
                    const wd = wordDiffs[i];
                    const rows: ReactNode[] = [];

                    if (line.type === "equal") {
                        rows.push(
                            <div className="diff-row" key={`${i}-e`}>
                                <span className="gutter-marker"> </span>
                                <span className="line-no">{line.left?.lineNumber}</span>
                                <span className="line-no">{line.right?.lineNumber}</span>
                                <span className="code">{line.left?.raw}</span>
                            </div>
                        );
                    } else if (line.type === "delete") {
                        rows.push(
                            <div className="diff-row diff-row--delete" key={`${i}-d`}>
                                <span className="gutter-marker">-</span>
                                <span className="line-no">{line.left?.lineNumber}</span>
                                <span className="line-no" />
                                <span className="code">{line.left?.raw}</span>
                            </div>
                        );
                    } else if (line.type === "insert") {
                        rows.push(
                            <div className="diff-row diff-row--insert" key={`${i}-i`}>
                                <span className="gutter-marker">+</span>
                                <span className="line-no" />
                                <span className="line-no">{line.right?.lineNumber}</span>
                                <span className="code">{line.right?.raw}</span>
                            </div>
                        );
                    } else {
                        rows.push(
                            <div className="diff-row diff-row--delete" key={`${i}-md`}>
                                <span className="gutter-marker">-</span>
                                <span className="line-no">{line.left?.lineNumber}</span>
                                <span className="line-no" />
                                <span className="code">
                                    {wd ? <WordSegments segments={wd.left} /> : line.left?.raw}
                                </span>
                            </div>,
                            <div className="diff-row diff-row--insert" key={`${i}-mi`}>
                                <span className="gutter-marker">+</span>
                                <span className="line-no" />
                                <span className="line-no">{line.right?.lineNumber}</span>
                                <span className="code">
                                    {wd ? <WordSegments segments={wd.right} /> : line.right?.raw}
                                </span>
                            </div>
                        );
                    }

                    return rows;
                })}
            </div>
        );
    }

    return (
        <div className="diff-view diff-split">
            {diffLines.map((line, i) => {
                const wd = wordDiffs[i];

                const leftClass =
                    line.type === "delete" || line.type === "modify"
                        ? "diff-cell--delete"
                        : line.type === "insert"
                        ? "diff-cell--empty"
                        : "";

                const rightClass =
                    line.type === "insert" || line.type === "modify"
                        ? "diff-cell--insert"
                        : line.type === "delete"
                        ? "diff-cell--empty"
                        : "";

                return (
                    <div className="diff-row" key={i}>
                        <span className={`line-no ${leftClass}`}>{line.left?.lineNumber ?? ""}</span>
                        <span className={`code ${leftClass}`}>
                            {line.left ? (wd ? <WordSegments segments={wd.left} /> : line.left.raw) : ""}
                        </span>
                        <span className={`line-no ${rightClass}`}>{line.right?.lineNumber ?? ""}</span>
                        <span className={`code ${rightClass}`}>
                            {line.right ? (wd ? <WordSegments segments={wd.right} /> : line.right.raw) : ""}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}

export default DiffView;
