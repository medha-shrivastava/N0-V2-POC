"use client";

import { useMemo, useState } from "react";
import type { ChatFeedItem } from "@/lib/mock/chat-feed";
import { ArrowUp, FileText, Lightbulb, LoaderCircle, MessageCircle, Pencil, Plus } from "lucide-react";
import { UI_MESSAGES } from "@/lib/messages";

interface EditorChatPanelProps {
  feed: ChatFeedItem[];
  isStreaming?: boolean;
  generationStatus?: string;
  previewStatus?: string;
  progress?: number;
  fileChanges?: string[];
}

const FILES = [
  "index.css",
  "tailwind.config.ts",
  "Navigation.tsx",
  "HeroSection.tsx",
  "AboutSection.tsx",
  "WorkSection.tsx",
  "SkillsSection.tsx",
  "ContactSection.tsx",
];

function MessageBlock({ item }: { item: ChatFeedItem }) {
  const isUser = item.role === "user";
  const isThinking = item.role === "thinking";
  const isAssistant = item.role === "assistant";
  const [showAll, setShowAll] = useState(false);
  const visibleFiles = showAll ? FILES : FILES.slice(0, 5);

  return (
    <article className="space-y-3">
      {item.title && isUser && <p className="mb-3 text-center text-[11px] text-[#9CA3AF]">{item.title}</p>}
      {isUser && <div className="max-w-full rounded-xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] leading-[1.5] text-[#1A1A1A]">{item.content}</div>}
      {isThinking && (
        <p className="mb-2 flex items-center gap-2 text-[12px] italic text-[#9CA3AF]">
          <Lightbulb className="h-[13px] w-[13px]" />
          Thought for 30s
        </p>
      )}
      {isAssistant && (
        <>
          <p className="text-[14px] leading-[1.7] text-[#374151]">{item.content}</p>
          <p className="text-[14px] font-semibold text-[#1A1A1A]">Design Direction:</p>
          <ul className="ml-4 list-disc space-y-1 text-[14px] leading-[1.7] text-[#374151]">
            {item.bullets?.slice(0, 5).map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <p className="text-[14px] font-semibold text-[#1A1A1A]">Features for V1:</p>
          <ul className="ml-4 list-disc space-y-1 text-[14px] leading-[1.7] text-[#374151]">
            {item.bullets?.slice(5).map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <p className="text-[14px] font-semibold text-[#1A1A1A]">Let me build this:</p>
          <div className="space-y-1">
            {visibleFiles.map((file, index) => (
              <div key={file} className="flex items-center gap-2 py-1">
                <FileText className="h-[13px] w-[13px] text-[#9CA3AF]" />
                <span className="text-[11px] text-[#9CA3AF]">Edited</span>
                <span className="rounded bg-[#F3F4F6] px-2 py-0.5 font-mono text-[11px] text-[#374151]">{file}</span>
                {showAll && index === visibleFiles.length - 1 && <LoaderCircle className="h-3 w-3 animate-spin text-[#9CA3AF]" />}
                {!showAll && index === visibleFiles.length - 1 && (
                  <button className="ml-auto text-[11px] text-[#6B7280]" onClick={() => setShowAll(true)}>
                    Show all
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {(item.chips ?? []).map((chip) => (
              <button key={chip} className="cursor-pointer rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[12px] text-[#374151] hover:bg-[#F9FAFB]">
                {chip}
              </button>
            ))}
          </div>
        </>
      )}
    </article>
  );
}

export function EditorChatPanel({
  feed,
  isStreaming = false,
  generationStatus = "",
  previewStatus = "",
  progress = 0,
  fileChanges = [],
}: EditorChatPanelProps) {
  const prompt = useMemo(() => UI_MESSAGES.editor.askPlaceholder, []);
  const [input, setInput] = useState("");
  const liveStatus = generationStatus || previewStatus || (isStreaming ? "running" : "idle");
  const liveProgress = Math.max(0, Math.min(100, Math.round(progress ?? 0)));
  const files = fileChanges;

  return (
    <section className="flex h-[calc(100vh-48px)] w-[420px] flex-col border-r border-[#E5E7EB] bg-white">
      <div className="flex h-8 items-center gap-2 border-b border-[#F3F4F6] px-4">
        <span className={`h-1.5 w-1.5 rounded-full ${isStreaming ? "animate-pulse bg-[#2563EB]" : "bg-[#9CA3AF]"}`} />
        <span className="text-[11px] text-[#9CA3AF]">
          {isStreaming ? `Generating (${liveStatus}${liveProgress > 0 ? ` ${liveProgress}%` : ""})` : UI_MESSAGES.editor.loadingLivePreview}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {files.length > 0 && (
          <div className="mb-4 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-3">
            <p className="mb-2 text-[12px] font-medium text-[#374151]">Live file edits</p>
            <div className="space-y-1">
              {files.slice(-6).map((file) => (
                <div key={file} className="flex items-center gap-2 py-0.5">
                  <FileText className="h-[13px] w-[13px] text-[#9CA3AF]" />
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-[#374151]">{file}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="space-y-3">
          {feed.map((item) => (
            <MessageBlock key={item.id} item={item} />
          ))}
        </div>
      </div>
      <div className="border-t border-[#E5E7EB] bg-white p-3">
        <div className="flex items-center gap-3">
          <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-[#1A1A1A] text-[12px] text-white">N</span>
          <div className="flex-1 space-y-2">
            <textarea
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={prompt}
              className="min-h-6 w-full resize-none bg-transparent text-[14px] text-[#1A1A1A] outline-none placeholder:text-[#9CA3AF]"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="text-[#6B7280]">
                  <Plus className="h-[18px] w-[18px]" />
                </button>
                <button className="flex items-center gap-1 text-[13px] text-[#6B7280]">
                  <Pencil className="h-[14px] w-[14px]" />
                  Visual edits
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 text-[13px] text-[#6B7280]">
                  <MessageCircle className="h-[14px] w-[14px]" />
                  Chat
                </button>
                <button
                  disabled={input.trim().length === 0}
                  className={`grid h-8 w-8 place-items-center rounded-full ${input.trim().length ? "bg-[#1A1A1A] text-white" : "cursor-not-allowed bg-[#D1D5DB] text-white"}`}
                >
                  <ArrowUp className="h-[15px] w-[15px]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
