import { type Token } from "../../models/Token";
import { type Edit } from "../../models/Edit";

export function myers(left: Token[], right: Token[]): Edit[] {
    const N = left.length;
    const M = right.length;

    const max = N + M;
    const offset = max;

    const v = new Array<number>(2 * max + 1).fill(0);

    // Stores V after every D iteration
    const trace: number[][] = [];

    for (let d = 0; d <= max; d++) {

        trace.push([...v]);

        for (let k = -d; k <= d; k += 2) {

            let x: number;

            if (
                k === -d ||
                (k !== d && v[offset + k - 1] < v[offset + k + 1])
            ) {
                // insertion
                x = v[offset + k + 1];
            } else {
                // deletion
                x = v[offset + k - 1] + 1;
            }

            let y = x - k;

            // snake
            while (
                x < N &&
                y < M &&
                left[x].text === right[y].text
            ) {
                x++;
                y++;
            }

            v[offset + k] = x;

            if (x >= N && y >= M) {
                return backtrack(trace, left, right);
            }
        }
    }

    return [];
}

function backtrack(
    trace: number[][],
    left: Token[],
    right: Token[]
): Edit[] {

    const edits: Edit[] = [];

    const N = left.length;
    const M = right.length;

    const max = N + M;
    const offset = max;

    let x = N;
    let y = M;

    for (let d = trace.length - 1; d > 0; d--) {

        const v = trace[d];

        const k = x - y;

        let prevK: number;

        if (
            k === -d ||
            (k !== d && v[offset + k - 1] < v[offset + k + 1])
        ) {
            prevK = k + 1;
        } else {
            prevK = k - 1;
        }

        const prevX = v[offset + prevK];
        const prevY = prevX - prevK;

        while (x > prevX && y > prevY) {

            edits.push({
                type: "equal",
                left: left[x - 1],
                right: right[y - 1]
            });

            x--;
            y--;
        }

        if (d > 0) {

            if (x === prevX) {

                edits.push({
                    type: "insert",
                    right: right[prevY]
                });

            } else {

                edits.push({
                    type: "delete",
                    left: left[prevX]
                });

            }

        }

        x = prevX;
        y = prevY;
    }

    while (x > 0 && y > 0) {

        edits.push({
            type: "equal",
            left: left[x - 1],
            right: right[y - 1]
        });

        x--;
        y--;
    }

    return edits.reverse();
}