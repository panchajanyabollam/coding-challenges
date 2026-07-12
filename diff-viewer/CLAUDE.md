# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check (`tsc -b`) then production build via Vite
- `npm run lint` — run ESLint over the project
- `npm run preview` — preview the production build

There is no test suite or test runner configured in this project yet.

## Architecture

This is a browser-based side-by-side code diff viewer (React + TypeScript + Vite), built around a Myers diff
algorithm implemented from scratch. Data flows through a fixed pipeline:

```
raw text (left/right editors)
  -> tokenize()            src/algorithms/tokenizer.ts   — splits text into per-line Token[]
  -> myers()               src/algorithms/myers/Myers.ts — Myers O(ND) shortest-edit-script diff, returns Edit[]
  -> mapEdits()            src/algorithms/myers/EditMapper.ts — collapses Edit[] into DiffLine[] (pairs adjacent
                                                                delete+insert into a single "delete"-type modified
                                                                line; otherwise passes through equal/insert/delete)
  -> DiffRenderer           src/components/diff/DiffRenderer.ts — currently an empty stub; rendering of DiffLine[]
                                                                    into the UI is not yet implemented
```

Core types live in `src/models/`:
- `Token` — one line of source text (`id`, `lineNumber`, `text`)
- `Edit` — a single Myers edit op (`type: "insert" | "delete" | "equal"`, `token`)
- `DiffLine` — a rendered diff row (`left?`, `right?`, `type`), the output of `EditMapper`

Tokenization is line-based (one `Token` per line, compared by exact `text` equality), not word/char-based — the
Myers algorithm operates on lines, not characters.

`src/App.tsx` holds the two editor states (`leftCode`, `rightCode`) and wires the "Compare" button to run the
pipeline above. Note the diff pipeline's output (`diff`) is currently computed but not yet passed to any renderer
or displayed — the UI wiring past `mapEdits` is unfinished.

`src/components/editors/EditorPane.tsx` wraps `@monaco-editor/react`; language is hardcoded to `"java"` and theme
to `"vs-dark"`.

Several directories are present as empty scaffolding for planned work and contain no files yet:
`src/components/layouts/`, `src/components/toolbar/`, `src/hooks/`, `src/utils/`, `src/styles/`, `src/assets/`.
