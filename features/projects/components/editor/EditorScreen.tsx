"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { projectsApi } from "@/features/projects/api";
import type { ChatFeedItem } from "@/lib/mock/chat-feed";
import { EditorChatPanel } from "./EditorChatPanel";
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
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt")?.trim() ?? "";
  const [previewState, setPreviewState] = useState({ previewUrl: project.previewUrl, loading: false, error: null as string | null });

  useEffect(() => {
    let isActive = true;

    async function loadPreview() {
      setPreviewState((current) => ({ ...current, loading: true, error: null }));

      try {
        let preview = await projectsApi.getPreview(project.id);

        if (prompt && !preview?.previewUrl) {
          await projectsApi.startGeneration(project.id, {
            prompt,
            mode: "chat",
            context: {
              targetFramework: project.framework,
              targetLanguage: project.language,
            },
          });
          preview = await projectsApi.getPreview(project.id);
        }

        if (!isActive) return;

        setPreviewState({
          previewUrl: preview?.previewUrl || project.previewUrl,
          loading: false,
          error: null,
        });
      } catch (error) {
        if (!isActive) return;

        setPreviewState({
          previewUrl: project.previewUrl,
          loading: false,
          error: error instanceof Error ? error.message : "Failed to fetch",
        });
      }
    }

    void loadPreview();

    return () => {
      isActive = false;
    };
  }, [project.framework, project.id, project.language, project.previewUrl, prompt]);

  return (
    <div className="h-screen overflow-hidden bg-[#fbfaf8]">
      <div className="h-screen">
        <EditorTopbar projectName={project.name} />
        <div className="flex h-[calc(100%-48px)]">
          <EditorChatPanel feed={feed} />
          <main className="flex-1">
            <EditorPreviewPanel previewUrl={previewState.previewUrl} />
          </main>
        </div>
      </div>
    </div>
  );
}
