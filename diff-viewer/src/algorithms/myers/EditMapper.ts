import { type Edit } from "../../models/Edit";
import { type DiffLine } from "../../models/DiffLine";

export function mapEdits(edits: Edit[]): DiffLine[] {

    const result: DiffLine[] = [];

    let i = 0;

    while (i < edits.length) {

        const current = edits[i];

        if (current.type === "equal") {

            result.push({
                left: current.left,
                right: current.right,
                type: "equal"
            });

            i++;
            continue;
        }

        if (
            current.type === "delete" &&
            i + 1 < edits.length &&
            edits[i + 1].type === "insert"
        ) {

            result.push({
                left: current.left,
                right: edits[i + 1].right,
                type: "modify"
            });

            i += 2;

            continue;
        }

        if (current.type === "delete") {

            result.push({
                left: current.left,
                type: "delete"
            });

        } else {

            result.push({
                right: current.right,
                type: "insert"
            });

        }

        i++;
    }

    return result;
}
