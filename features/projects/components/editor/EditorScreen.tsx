"use client";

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
  return (
    <div className="h-screen overflow-hidden bg-[#fbfaf8]">
      <div className="h-screen">
        <EditorTopbar projectName={project.name} />
        <div className="flex h-[calc(100%-48px)]">
          <EditorChatPanel feed={feed} />
          <main className="flex-1">
            <EditorPreviewPanel previewUrl={project.previewUrl} />
          </main>
        </div>
      </div>
    </div>
  );
}
