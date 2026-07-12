import { tokenizeWords } from "../algorithms/tokenizer";
import { myers } from "../algorithms/myers/Myers";

export interface WordSegment {
    text: string;
    type: "equal" | "insert" | "delete";
}

export interface WordDiff {
    left: WordSegment[];
    right: WordSegment[];
}

/** Word-level diff between two lines, used to highlight the exact change within a modified line. */
export function computeWordDiff(leftText: string, rightText: string): WordDiff {

    const leftTokens = tokenizeWords(leftText);
    const rightTokens = tokenizeWords(rightText);
    const edits = myers(leftTokens, rightTokens);

    const left: WordSegment[] = [];
    const right: WordSegment[] = [];

    for (const edit of edits) {

        if (edit.type === "equal" && edit.left && edit.right) {
            left.push({ text: edit.left.text, type: "equal" });
            right.push({ text: edit.right.text, type: "equal" });
        } else if (edit.type === "delete" && edit.left) {
            left.push({ text: edit.left.text, type: "delete" });
        } else if (edit.type === "insert" && edit.right) {
            right.push({ text: edit.right.text, type: "insert" });
        }
    }

    return { left, right };
}
