import Editor from "@monaco-editor/react";

interface EditorPaneProps {
    value: string;
    language: string;
    onChange: (value: string) => void;
}

function EditorPane({ value, language, onChange }: EditorPaneProps) {
    return (
        <Editor
            height="100%"
            language={language}
            theme="vs-dark"
            value={value}
            onChange={(nextValue) => onChange(nextValue || "")}
            options={{
                minimap: {
                    enabled: false,
                },
                fontSize: 14,
                automaticLayout: true,
                scrollBeyondLastLine: false,
            }}
        />
    );
}

export default EditorPane;