"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, FileCode2, Folder, GitCompare, Moon, Sun, WrapText, X } from "lucide-react";
import { CODE_FILES, CODE_TREE, DEFAULT_ACTIVE_FILE_PATH, getCodeFile, type CodeFile, type CodeTreeNode } from "@/lib/mock/code-files";

const MonacoEditor = dynamic(() => import("@monaco-editor/react").then((mod) => mod.default), { ssr: false });
const MonacoDiffEditor = dynamic(() => import("@monaco-editor/react").then((mod) => mod.DiffEditor), { ssr: false });
let monacoReactTypesRegistered = false;

function getLanguageIconColor(path: string) {
  if (path.endsWith(".tsx")) return "#4EC9B0";
  if (path.endsWith(".css")) return "#CE9178";
  if (path.endsWith(".json")) return "#DCDCAA";
  if (path.endsWith(".html")) return "#D19A66";
  return "#9CA3AF";
}

function fileLanguage(path: string) {
  if (path.endsWith(".tsx")) return "typescript";
  if (path.endsWith(".css")) return "css";
  if (path.endsWith(".json")) return "json";
  if (path.endsWith(".html")) return "html";
  return "plaintext";
}

interface EditorCodePanelProps {
  files?: CodeFile[];
}

export function EditorCodePanel({ files = CODE_FILES }: EditorCodePanelProps) {
  const [activeFilePath, setActiveFilePath] = useState(DEFAULT_ACTIVE_FILE_PATH);
  const [openTabs, setOpenTabs] = useState<string[]>([DEFAULT_ACTIVE_FILE_PATH]);
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    "my-app": true,
    public: true,
    src: true,
    "src/components": true,
  });
  const [showDiff, setShowDiff] = useState(false);
  const [theme, setTheme] = useState<"vanilla-beige" | "vs-dark">("vanilla-beige");
  const isLightTheme = theme === "vanilla-beige";

  const activeFile = useMemo(() => files.find((file) => file.path === activeFilePath), [activeFilePath, files]);
  const treeFilePaths = useMemo(() => {
    const paths: string[] = [];
    const walk = (nodes: CodeTreeNode[]) => {
      for (const node of nodes) {
        if (node.type === "file") paths.push(node.path);
        if (node.type === "folder") walk(node.children);
      }
    };
    walk(CODE_TREE);
    return new Set(paths);
  }, []);
  const streamedOnlyFiles = useMemo(() => files.filter((file) => !treeFilePaths.has(file.path)), [files, treeFilePaths]);

  const openFile = (path: string) => {
    setActiveFilePath(path);
    setOpenTabs((current) => (current.includes(path) ? current : [...current, path]));
  };

  const closeTab = (path: string) => {
    setOpenTabs((current) => {
      const next = current.filter((tabPath) => tabPath !== path);
      if (next.length === 0) {
        setActiveFilePath(DEFAULT_ACTIVE_FILE_PATH);
        return [DEFAULT_ACTIVE_FILE_PATH];
      }
      if (activeFilePath === path) setActiveFilePath(next[next.length - 1]);
      return next;
    });
  };

  const toggleFolder = (folderPath: string) => {
    setOpenFolders((current) => ({ ...current, [folderPath]: !current[folderPath] }));
  };

  const renderTree = (node: CodeTreeNode, depth = 0) => {
    if (node.type === "folder") {
      const isOpen = openFolders[node.path] ?? Boolean(node.defaultOpen);
      return (
        <div key={node.path}>
          <button
            type="button"
            onClick={() => toggleFolder(node.path)}
            className={`flex w-full cursor-pointer items-center gap-1.5 px-3 py-0.5 text-left ${isLightTheme ? "hover:bg-[#DCCFBF]" : "hover:bg-[#2A2D2E]"}`}
            style={{ paddingLeft: `${12 + depth * 14}px` }}
          >
            {isOpen ? <ChevronDown size={12} color="#6B7280" /> : <ChevronRight size={12} color="#6B7280" />}
            <Folder size={12} color="#E8BF6A" />
            <span className={`text-[13px] ${isLightTheme ? "text-[#3E3328]" : "text-[#CCCCCC]"}`}>{node.name}</span>
          </button>
          {isOpen && node.children.map((child) => renderTree(child, depth + 1))}
        </div>
      );
    }

    const file = files.find((candidate) => candidate.path === node.path) ?? getCodeFile(node.path);
    if (!file) return <div key={node.path} />;
    const isActive = node.path === activeFilePath;

    return (
      <button
        key={node.path}
        type="button"
        onClick={() => openFile(node.path)}
        className={`flex w-full cursor-pointer items-center gap-1.5 px-3 py-0.5 text-left ${
          isActive ? "bg-[#094771] text-white" : isLightTheme ? "hover:bg-[#DCCFBF]" : "hover:bg-[#2A2D2E]"
        }`}
        style={{ paddingLeft: `${24 + depth * 14}px` }}
      >
        <FileCode2 size={12} color={getLanguageIconColor(node.path)} />
        <span className={`text-[13px] ${isActive ? "text-white" : isLightTheme ? "text-[#3E3328]" : "text-[#CCCCCC]"}`}>{file.name}</span>
      </button>
    );
  };

  const monacoEditorOptions = {
    fontFamily: "Fira Code",
    fontSize: 14,
    lineHeight: 21,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    automaticLayout: true,
  };

  const configureMonaco = (monaco: unknown) => {
    const m = monaco as {
      editor: { defineTheme: (name: string, themeData: Record<string, unknown>) => void };
      languages: {
        typescript: {
          typescriptDefaults: { setCompilerOptions: (options: Record<string, unknown>) => void };
          javascriptDefaults: {
            setDiagnosticsOptions: (options: Record<string, unknown>) => void;
            setCompilerOptions: (options: Record<string, unknown>) => void;
          };
          typescriptDefaultsWithDiagnostics?: { setDiagnosticsOptions: (options: Record<string, unknown>) => void };
          typescriptDefaultsAny?: { setDiagnosticsOptions: (options: Record<string, unknown>) => void };
          setDiagnosticsOptions?: (options: Record<string, unknown>) => void;
          JsxEmit: { ReactJSX: number };
          ScriptTarget: { ESNext: number };
          ModuleResolutionKind: { NodeJs: number };
          ModuleKind: { ESNext: number };
        };
      };
    };
    m.editor.defineTheme("vanilla-beige", {
      base: "vs",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#F4EBDD",
        "editor.foreground": "#2D241A",
        "editorLineNumber.foreground": "#8C7C68",
        "editorLineNumber.activeForeground": "#5A4A37",
        "editorCursor.foreground": "#7A5E3A",
        "editor.selectionBackground": "#E3D3BE",
        "editor.inactiveSelectionBackground": "#EADBC8",
        "editorIndentGuide.background1": "#E8DAC7",
        "editorIndentGuide.activeBackground1": "#D7C4AA",
      },
    });

    m.languages.typescript.typescriptDefaults.setCompilerOptions({
      jsx: m.languages.typescript.JsxEmit.ReactJSX,
      allowNonTsExtensions: true,
      target: m.languages.typescript.ScriptTarget.ESNext,
      moduleResolution: m.languages.typescript.ModuleResolutionKind.NodeJs,
      module: m.languages.typescript.ModuleKind.ESNext,
      allowSyntheticDefaultImports: true,
      esModuleInterop: true,
      skipLibCheck: true,
    });
    const tsDefaults = m.languages.typescript as unknown as {
      typescriptDefaults: {
        setDiagnosticsOptions: (options: Record<string, unknown>) => void;
      };
      javascriptDefaults: {
        setDiagnosticsOptions: (options: Record<string, unknown>) => void;
      };
    };
    tsDefaults.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: true,
    });
    tsDefaults.javascriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: true,
    });
    if (!monacoReactTypesRegistered) {
      const defaults = (m.languages.typescript as unknown as { typescriptDefaults: { addExtraLib: (content: string, filePath?: string) => void } }).typescriptDefaults;
      defaults.addExtraLib(
        `
declare module "react" {
  const React: any;
  export default React;
}
declare module "react-dom/client" {
  export const createRoot: any;
}
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
`,
        "file:///node_modules/@types/react/index.d.ts",
      );
      monacoReactTypesRegistered = true;
    }
  };

  return (
    <div className={`h-[calc(100vh-48px)] flex-1 overflow-hidden ${isLightTheme ? "bg-[#EDE4D8]" : "bg-[#1E1E1E]"}`}>
      <div className="flex h-full">
        <aside className={`h-full w-[220px] overflow-y-auto border-r font-mono ${isLightTheme ? "border-[#D8CDBE] bg-[#E6DCCD]" : "border-[#252526] bg-[#1E1E1E]"}`}>
          <p className={`px-3 pb-1 pt-3 text-[10px] tracking-widest ${isLightTheme ? "text-[#7A6C5A]" : "text-[#6B7280]"}`}>EXPLORER</p>
          <div>{CODE_TREE.map((node) => renderTree(node))}</div>
          {streamedOnlyFiles.length > 0 && (
            <div className="mt-2 border-t border-[#D8CDBE] pt-2">
              <p className={`px-3 pb-1 text-[10px] tracking-widest ${isLightTheme ? "text-[#7A6C5A]" : "text-[#6B7280]"}`}>STREAMED</p>
              <div>
                {streamedOnlyFiles.map((file) => (
                  <button
                    key={file.path}
                    type="button"
                    onClick={() => openFile(file.path)}
                    className={`flex w-full cursor-pointer items-center gap-1.5 px-3 py-0.5 text-left ${
                      activeFilePath === file.path ? "bg-[#094771] text-white" : isLightTheme ? "hover:bg-[#DCCFBF]" : "hover:bg-[#2A2D2E]"
                    }`}
                  >
                    <FileCode2 size={12} color={getLanguageIconColor(file.path)} />
                    <span className={`text-[13px] ${activeFilePath === file.path ? "text-white" : isLightTheme ? "text-[#3E3328]" : "text-[#CCCCCC]"}`}>{file.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>

        <section className={`flex h-full flex-1 flex-col ${isLightTheme ? "bg-[#EFE5D7]" : "bg-[#1E1E1E]"}`}>
          <div className={`flex h-[35px] items-center gap-2 border-b px-3 ${isLightTheme ? "border-[#D8CDBE] bg-[#E2D6C6]" : "border-[#1E1E1E] bg-[#252526]"}`}>
            <div className="flex items-center gap-1 overflow-x-auto">
              {openTabs.map((tabPath) => {
                const tabFile = files.find((candidate) => candidate.path === tabPath) ?? getCodeFile(tabPath);
                if (!tabFile) return null;
                const active = tabPath === activeFilePath;
                return (
                  <button
                    key={tabPath}
                    type="button"
                    className={`flex items-center gap-2 px-3 py-1 font-mono text-[12px] ${
                      active
                        ? isLightTheme
                          ? "border-t border-[#007ACC] bg-[#F3EBDF] text-[#2E2418]"
                          : "border-t border-[#007ACC] bg-[#1E1E1E] text-[#CCCCCC]"
                        : isLightTheme
                          ? "bg-[#DCCFBF] text-[#6C5D4B] hover:bg-[#E9DFD2]"
                          : "bg-[#2D2D2D] text-[#969696] hover:bg-[#1E1E1E]"
                    }`}
                    onClick={() => setActiveFilePath(tabPath)}
                  >
                    {tabFile.name}
                    <X
                      size={10}
                      className={isLightTheme ? "text-[#7C6C58] hover:text-[#2E2418]" : "text-[#969696] hover:text-white"}
                      onClick={(event) => {
                        event.stopPropagation();
                        closeTab(tabPath);
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className={`ml-auto flex items-center gap-1 text-[12px] ${isLightTheme ? "text-[#7C6C58] hover:text-[#2E2418]" : "text-[#9CA3AF] hover:text-[#CCCCCC]"}`}
              onClick={() => setShowDiff((current) => !current)}
            >
              <GitCompare size={14} />
              {showDiff ? "Hide Diff" : "Show Diff"}
            </button>
            <div className={`h-4 w-px ${isLightTheme ? "bg-[#BAA994]" : "bg-[#3C3C3C]"}`} />
            <button type="button" className={isLightTheme ? "text-[#7C6C58] hover:text-[#2E2418]" : "text-[#9CA3AF] hover:text-[#CCCCCC]"}>
              <WrapText size={14} />
            </button>
            <div className={`h-4 w-px ${isLightTheme ? "bg-[#BAA994]" : "bg-[#3C3C3C]"}`} />
            <button
              type="button"
              className={isLightTheme ? "text-[#7C6C58] hover:text-[#2E2418]" : "text-[#9CA3AF] hover:text-[#CCCCCC]"}
              onClick={() => setTheme((current) => (current === "vanilla-beige" ? "vs-dark" : "vanilla-beige"))}
            >
              {theme === "vanilla-beige" ? <Moon size={14} /> : <Sun size={14} />}
            </button>
          </div>

          <div className="flex h-[calc(100%-35px)]">
            <div className={showDiff ? "h-full w-[60%] border-r border-[#252526]" : "h-full w-full"}>
              <MonacoEditor
                path={activeFilePath}
                value={activeFile?.content ?? ""}
                language={fileLanguage(activeFilePath)}
                theme={theme}
                beforeMount={configureMonaco}
                options={monacoEditorOptions}
              />
            </div>
            {showDiff && (
              <div className="h-full w-[40%]">
                <MonacoDiffEditor
                  originalModelPath={`original://${activeFilePath}`}
                  modifiedModelPath={`modified://${activeFilePath}`}
                  original={activeFile?.original ?? activeFile?.content ?? ""}
                  modified={activeFile?.content ?? ""}
                  language={fileLanguage(activeFilePath)}
                  theme={theme}
                  beforeMount={configureMonaco}
                  options={{
                    readOnly: true,
                    ...monacoEditorOptions,
                  }}
                />
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
