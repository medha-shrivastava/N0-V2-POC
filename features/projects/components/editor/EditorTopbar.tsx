"use client";

import {
  BarChart2,
  Bookmark,
  ChevronDown,
  Clock3,
  Cloud,
  ExternalLink,
  GitBranch,
  Globe,
  Plus,
  RefreshCw,
  Share2,
  Sparkles,
} from "lucide-react";
import { UI_MESSAGES } from "@/lib/messages";

interface EditorTopbarProps {
  projectName: string;
  mode: "preview" | "code";
  onModeChange: (mode: "preview" | "code") => void;
}

export function EditorTopbar({ projectName, mode, onModeChange }: EditorTopbarProps) {
  return (
    <header className="relative flex h-12 items-center gap-3 border-b border-[#E5E7EB] bg-white px-4">
      <div className="flex items-center gap-2">
        <div className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-[#ef4444] via-[#ec4899] to-[#8b5cf6] text-[10px] font-bold text-white">
          L
        </div>
        <div className="h-4 w-px bg-[#E5E7EB]" />
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1">
            <p className="text-[14px] font-semibold text-[#1A1A1A]">{projectName}</p>
            <ChevronDown className="h-[14px] w-[14px] text-[#9CA3AF]" />
          </div>
          <p className="text-[11px] text-[#9CA3AF]">{UI_MESSAGES.editor.loadingLivePreview}</p>
        </div>
      </div>

      <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1">
        <button className="rounded p-1.5 text-[#6B7280] hover:bg-[#F3F4F6]">
          <Clock3 className="h-4 w-4" />
        </button>
        <button className="rounded p-1.5 text-[#6B7280] hover:bg-[#F3F4F6]">
          <Bookmark className="h-4 w-4" />
        </button>
        <div className="mx-1 w-2" />
        <div className="flex items-center gap-0.5 rounded-full bg-[#F3F4F6] p-0.5">
          <button
            type="button"
            onClick={() => onModeChange("preview")}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium ${
              mode === "preview" ? "bg-white text-[#1A1A1A] shadow-sm" : "text-[#6B7280] hover:bg-white"
            }`}
          >
            <Globe className="h-[14px] w-[14px]" />
            {UI_MESSAGES.editor.preview}
          </button>
          <button className="rounded-full p-1.5 text-[#6B7280] hover:bg-white">
            <Cloud className="h-[14px] w-[14px]" />
          </button>
          <button className="rounded-full p-1.5 text-[#6B7280] hover:bg-white">
            <Sparkles className="h-[14px] w-[14px]" />
          </button>
          <button
            type="button"
            onClick={() => onModeChange("code")}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium ${
              mode === "code" ? "bg-white text-[#1A1A1A] shadow-sm" : "text-[#6B7280] hover:bg-white"
            }`}
          >
            <span className="font-mono text-[12px]">&lt;/&gt;</span>
          </button>
          <button className="rounded-full p-1.5 text-[#6B7280] hover:bg-white">
            <BarChart2 className="h-[14px] w-[14px]" />
          </button>
          <button className="rounded-full p-1.5 text-[#6B7280] hover:bg-white">
            <Plus className="h-[14px] w-[14px]" />
          </button>
        </div>
        <div className="mx-1 w-2" />
        <div className="flex items-center gap-1 rounded-md bg-[#F3F4F6] px-3 py-1">
          <span className="text-[12px] text-[#9CA3AF]">/</span>
          <input placeholder="" className="w-28 bg-transparent text-[12px] text-[#9CA3AF] outline-none" />
        </div>
        <button className="rounded p-1 text-[#9CA3AF] hover:text-[#6B7280]">
          <ExternalLink className="h-[15px] w-[15px]" />
        </button>
        <button className="rounded p-1 text-[#9CA3AF] hover:text-[#6B7280]">
          <RefreshCw className="h-[15px] w-[15px]" />
        </button>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-[#EC4899] text-[11px] font-bold text-white">S</span>
        <button className="flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1 text-[13px] text-[#374151]">
          <Share2 className="h-[14px] w-[14px]" />
          {UI_MESSAGES.editor.share}
        </button>
        <button className="text-[#374151] hover:text-[#1A1A1A]">
          <GitBranch className="h-[18px] w-[18px]" />
        </button>
        <button className="rounded-md bg-[#2563EB] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#1D4ED8]">
          {UI_MESSAGES.editor.publish}
        </button>
      </div>
    </header>
  );
}
