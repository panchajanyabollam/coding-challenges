import { type Token } from "./Token";

export interface DiffLine {

    left?: Token;

    right?: Token;

    type: "equal" | "insert" | "delete" | "modify";

}