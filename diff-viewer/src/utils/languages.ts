export interface LanguageOption {
    id: string;
    label: string;
}

export const LANGUAGES: LanguageOption[] = [
    { id: "plaintext", label: "Plain Text" },
    { id: "javascript", label: "JavaScript" },
    { id: "typescript", label: "TypeScript" },
    { id: "python", label: "Python" },
    { id: "java", label: "Java" },
    { id: "csharp", label: "C#" },
    { id: "cpp", label: "C++" },
    { id: "c", label: "C" },
    { id: "go", label: "Go" },
    { id: "rust", label: "Rust" },
    { id: "ruby", label: "Ruby" },
    { id: "php", label: "PHP" },
    { id: "sql", label: "SQL" },
    { id: "json", label: "JSON" },
    { id: "yaml", label: "YAML" },
    { id: "html", label: "HTML" },
    { id: "css", label: "CSS" },
    { id: "markdown", label: "Markdown" },
    { id: "shell", label: "Shell" },
];
