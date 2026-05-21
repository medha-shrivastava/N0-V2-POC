"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { projectsApi } from "@/features/projects/api";
import type { ChatFeedItem } from "@/lib/mock/chat-feed";
import { CODE_FILES, type CodeFile, type CodeFileLanguage } from "@/lib/mock/code-files";
import { EditorChatPanel } from "./EditorChatPanel";
import { EditorCodePanel } from "./EditorCodePanel";
import { EditorPreviewPanel } from "./EditorPreviewPanel";
import { EditorTopbar } from "./EditorTopbar";

interface EditorProject {
  id: string;
  name: string;
  seedPrompt: string;
  framework: string;
  language: string;
  previewUrl: string;
  chat_id: string;
}

interface EditorScreenProps {
  project: EditorProject;
  feed: ChatFeedItem[];
}

export function EditorScreen({ project, feed }: EditorScreenProps) {
  const [mode, setMode] = useState<"preview" | "code">("preview");
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt")?.trim() ?? "";
  const [chatFeed, setChatFeed] = useState(feed);
  const [codeFiles, setCodeFiles] = useState<CodeFile[]>(CODE_FILES);
  const [previewState, setPreviewState] = useState({
    previewUrl: project.previewUrl,
    loading: false,
    error: null as string | null,
    generationStatus: "",
    previewStatus: "",
    progress: 0,
    fileChanges: [] as string[],
  });

  useEffect(() => {
    let isActive = true;
    let cleanup: (() => void) | null = null;

    const getLanguageFromPath = (path: string): CodeFileLanguage => {
      if (path.endsWith(".tsx")) return "typescript";
      if (path.endsWith(".css")) return "css";
      if (path.endsWith(".json")) return "json";
      return "html";
    };

    const getFileNameFromPath = (path: string) => {
      const segments = path.split("/");
      return segments[segments.length - 1] ?? path;
    };

    async function loadPreview() {
      setPreviewState((current) => ({ ...current, loading: true, error: null }));

      try {
        let preview = await projectsApi.getPreview(project.id);

        if (prompt) {
          const generation = await projectsApi.startGeneration(project.id, {
            prompt,
            mode: "chat",
            context: {
              targetFramework: project.framework,
              targetLanguage: project.language,
            },
          });

          if (generation?.id) {
            const stopStream = projectsApi.streamGenerationEvents(project.id, generation.id, {
              onEvent: (event) => {
                if (!isActive) return;

                switch (event.type) {
                  case "generation.started":
                    setPreviewState((current) => ({
                      ...current,
                      loading: true,
                      error: null,
                      generationStatus: event.status || "running",
                    }));
                    return;
                  case "generation.progress":
                    setPreviewState((current) => ({
                      ...current,
                      loading: true,
                      generationStatus: event.status || current.generationStatus || "running",
                      progress: typeof event.progress === "number" ? event.progress : current.progress,
                    }));
                    return;
                  case "message.delta": {
                    const deltaText = (event.delta ?? event.message ?? "").trim();
                    if (!deltaText) return;
                    setChatFeed((current) => {
                      const last = current[current.length - 1];
                      if (last?.role === "assistant") {
                        const updatedLast = { ...last, content: `${last.content}${deltaText}` };
                        return [...current.slice(0, -1), updatedLast];
                      }
                      return [
                        ...current,
                        {
                          id: `stream-assistant-${Date.now()}`,
                          role: "assistant",
                          content: deltaText,
                        },
                      ];
                    });
                    return;
                  }
                  case "file.edited": {
                    const filePath = event.path ?? "";
                    if (!filePath) return;
                    setPreviewState((current) => ({
                      ...current,
                      fileChanges: current.fileChanges.includes(filePath) ? current.fileChanges : [...current.fileChanges, filePath],
                    }));
                    const streamContent = typeof event.content === "string" ? event.content : typeof event.code === "string" ? event.code : typeof event.fileContent === "string" ? event.fileContent : null;
                    if (streamContent !== null) {
                      const nextContent = streamContent;
                      setCodeFiles((current) => {
                        const existingIndex = current.findIndex((file) => file.path === filePath);
                        if (existingIndex === -1) {
                          return [
                            ...current,
                            {
                              path: filePath,
                              name: getFileNameFromPath(filePath),
                              language: event.language === "typescript" || event.language === "css" || event.language === "json" || event.language === "html" ? event.language : getLanguageFromPath(filePath),
                              content: nextContent,
                            },
                          ];
                        }
                        const next = [...current];
                        next[existingIndex] = { ...next[existingIndex], content: nextContent };
                        return next;
                      });
                    }
                    return;
                  }
                  case "preview.building":
                    setPreviewState((current) => ({
                      ...current,
                      loading: true,
                      previewStatus: "building",
                    }));
                    return;
                  case "preview.ready":
                    setPreviewState((current) => ({
                      ...current,
                      loading: false,
                      previewStatus: "ready",
                      previewUrl: event.previewUrl || current.previewUrl,
                    }));
                    return;
                  case "stream.complete":
                    setPreviewState((current) => ({
                      ...current,
                      loading: false,
                      generationStatus: event.status || "completed",
                      previewStatus: event.previewStatus || current.previewStatus || "ready",
                      previewUrl: event.previewUrl || current.previewUrl,
                    }));
                    return;
                  case "generation.failed":
                    setPreviewState((current) => ({
                      ...current,
                      loading: false,
                      generationStatus: event.status || "failed",
                      error: event.error || "Generation failed",
                    }));
                    return;
                  default:
                    return;
                }
              },
              onError: () => {
                if (!isActive) return;
                setPreviewState((current) => ({ ...current, error: current.error ?? "Live stream disconnected" }));
              },
            });
            cleanup = stopStream;
          }

          preview = await projectsApi.getPreview(project.id);
        }

        if (!isActive) return;

        setPreviewState({
          previewUrl: preview?.previewUrl || project.previewUrl,
          loading: false,
          error: null,
          generationStatus: "",
          previewStatus: preview?.status || "",
          progress: 0,
          fileChanges: [],
        });
      } catch (error) {
        if (!isActive) return;

        setPreviewState({
          previewUrl: project.previewUrl,
          loading: false,
          error: error instanceof Error ? error.message : "Failed to fetch",
          generationStatus: "",
          previewStatus: "",
          progress: 0,
          fileChanges: [],
        });
      }
    }

    void loadPreview();

    return () => {
      isActive = false;
      cleanup?.();
    };
  }, [project.framework, project.id, project.language, project.previewUrl, prompt]);

  useEffect(() => {
    setChatFeed(feed);
  }, [feed]);

  return (
    <div className="h-screen overflow-hidden bg-[#fbfaf8]">
      <div className="h-screen">
        <EditorTopbar projectName={project.name} mode={mode} onModeChange={setMode} />
        <div className="flex h-[calc(100%-48px)]">
          <EditorChatPanel
            feed={chatFeed}
            isStreaming={previewState.loading}
            generationStatus={previewState.generationStatus}
            previewStatus={previewState.previewStatus}
            progress={previewState.progress}
            fileChanges={previewState.fileChanges}
          />
          <main className="flex-1">
            {mode === "preview" ? <EditorPreviewPanel previewUrl={previewState.previewUrl} /> : <EditorCodePanel files={codeFiles} />}
          </main>
        </div>
      </div>
    </div>
  );
}
