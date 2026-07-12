import type { DiffLine } from "../../models/DiffLine";

/** Renders DiffLine[] as git-style unified diff text, for copying or exporting. */
export function renderUnifiedDiff(diffLines: DiffLine[]): string {

    const lines: string[] = [];

    for (const line of diffLines) {

        switch (line.type) {
            case "equal":
                lines.push(` ${line.left?.raw ?? ""}`);
                break;
            case "delete":
                lines.push(`-${line.left?.raw ?? ""}`);
                break;
            case "insert":
                lines.push(`+${line.right?.raw ?? ""}`);
                break;
            case "modify":
                lines.push(`-${line.left?.raw ?? ""}`);
                lines.push(`+${line.right?.raw ?? ""}`);
                break;
        }
    }

    return lines.join("\n");
}
