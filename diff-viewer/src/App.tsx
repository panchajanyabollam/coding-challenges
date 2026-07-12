import { useMemo, useState } from "react";
import EditorPane from "./components/editors/EditorPane";
import DiffView from "./components/diff/DiffView";
import Toolbar, { type AppMode, type ViewMode } from "./components/toolbar/Toolbar";
import { useDiff } from "./hooks/useDiff";
import { renderUnifiedDiff } from "./components/diff/DiffRenderer";
import { copyToClipboard } from "./utils/clipboard";
import { downloadTextFile } from "./utils/download";
import "./App.css";

function App() {

    const [leftCode, setLeftCode] = useState("");
    const [rightCode, setRightCode] = useState("");
    const [language, setLanguage] = useState("javascript");
    const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
    const [viewMode, setViewMode] = useState<ViewMode>("split");
    const [mode, setMode] = useState<AppMode>("edit");

    const { diffLines, compare, stats } = useDiff();

    const unifiedDiffText = useMemo(
        () => (diffLines ? renderUnifiedDiff(diffLines) : ""),
        [diffLines]
    );

    const handleCompare = () => {
        compare(leftCode, rightCode, { ignoreWhitespace });
        setMode("diff");
    };

    const handleSwap = () => {
        setLeftCode(rightCode);
        setRightCode(leftCode);
    };

    const handleClear = () => {
        setLeftCode("");
        setRightCode("");
        setMode("edit");
    };

    const handleCopy = () => copyToClipboard(unifiedDiffText);

    const handleExport = () => downloadTextFile("diff.patch", unifiedDiffText);

    return (
        <div className="app">
            <Toolbar
                mode={mode}
                language={language}
                onLanguageChange={setLanguage}
                ignoreWhitespace={ignoreWhitespace}
                onIgnoreWhitespaceChange={setIgnoreWhitespace}
                onCompare={handleCompare}
                onSwap={handleSwap}
                onClear={handleClear}
                onBackToEdit={() => setMode("edit")}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCopy={handleCopy}
                onExport={handleExport}
                stats={stats}
            />

            <main className="app__main">
                {mode === "edit" ? (
                    <div className="editors">
                        <div className="editor-pane">
                            <div className="editor-pane__label">Original</div>
                            <div className="editor-pane__editor">
                                <EditorPane value={leftCode} language={language} onChange={setLeftCode} />
                            </div>
                        </div>
                        <div className="editor-pane">
                            <div className="editor-pane__label">Modified</div>
                            <div className="editor-pane__editor">
                                <EditorPane value={rightCode} language={language} onChange={setRightCode} />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="diff-panel">
                        <DiffView diffLines={diffLines ?? []} viewMode={viewMode} />
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
