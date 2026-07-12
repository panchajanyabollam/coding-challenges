import { type Token } from "../models/Token";

export interface TokenizeOptions {
    ignoreWhitespace?: boolean;
}

export function tokenize(text: string, options: TokenizeOptions = {}): Token[] {

    const lines = text.split("\n");
    const ignoreWhitespace = options.ignoreWhitespace ?? false;

    return lines.map((line, index) => ({
        id: index,
        lineNumber: index + 1,
        text: ignoreWhitespace ? line.trim().replace(/\s+/g, " ") : line,
        raw: line,
    }));
}

const WORD_SPLIT_REGEX = /(\s+|[^\w\s]+)/;

/** Splits a single line into word/whitespace/punctuation runs, for inline diff highlighting. */
export function tokenizeWords(text: string): Token[] {

    return text
        .split(WORD_SPLIT_REGEX)
        .filter((part) => part.length > 0)
        .map((part, index) => ({
            id: index,
            lineNumber: 0,
            text: part,
            raw: part,
        }));
}
