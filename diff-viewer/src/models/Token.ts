export interface Token {
    id: number;
    lineNumber: number;
    /** Normalized text used for equality comparisons in the diff algorithm. */
    text: string;
    /** Original, unmodified text used for display. */
    raw: string;
}