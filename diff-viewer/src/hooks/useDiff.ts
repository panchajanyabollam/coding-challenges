import { useCallback, useMemo, useState } from "react";
import { tokenize, type TokenizeOptions } from "../algorithms/tokenizer";
import { myers } from "../algorithms/myers/Myers";
import { mapEdits } from "../algorithms/myers/EditMapper";
import { type DiffLine } from "../models/DiffLine";

export interface DiffStats {
    additions: number;
    deletions: number;
    modifications: number;
}

const EMPTY_STATS: DiffStats = { additions: 0, deletions: 0, modifications: 0 };

export function useDiff() {

    const [diffLines, setDiffLines] = useState<DiffLine[] | null>(null);

    const compare = useCallback((leftCode: string, rightCode: string, options: TokenizeOptions = {}) => {

        const leftTokens = tokenize(leftCode, options);
        const rightTokens = tokenize(rightCode, options);

        const edits = myers(leftTokens, rightTokens);

        setDiffLines(mapEdits(edits));
    }, []);

    const reset = useCallback(() => setDiffLines(null), []);

    const stats = useMemo<DiffStats>(() => {

        if (!diffLines) return EMPTY_STATS;

        return diffLines.reduce((acc, line) => {

            if (line.type === "insert") acc.additions++;
            else if (line.type === "delete") acc.deletions++;
            else if (line.type === "modify") acc.modifications++;

            return acc;
        }, { additions: 0, deletions: 0, modifications: 0 });
    }, [diffLines]);

    return { diffLines, compare, reset, stats };
}
