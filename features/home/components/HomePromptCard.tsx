"use client";

import { useEffect, useRef } from "react";
import { UI_MESSAGES } from "@/lib/messages";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, MessageSquare, Plus } from "@/components/icons";
import { cn } from "@/lib/utils/cn";

interface HomePromptCardProps {
  prompt: string;
  onChange: (value: string) => void;
  onSend: () => void;
}

export function HomePromptCard({ prompt, onChange, onSend }: HomePromptCardProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "0px";
    textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 220)}px`;
  }, [prompt]);

  const canSend = prompt.trim().length > 0;

  return (
    <div
      className="mx-auto w-full max-w-[680px] rounded-[20px] border border-black/10 bg-[rgba(250,248,243,0.85)] backdrop-blur-sm"
      style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.15)" }}
    >
      <textarea
        ref={textareaRef}
        value={prompt}
        onChange={(event) => onChange(event.target.value)}
        placeholder={UI_MESSAGES.home.promptPlaceholder}
        className="max-h-[220px] min-h-[56px] w-full resize-none bg-transparent px-5 pb-0 pt-5 text-[16px] leading-relaxed text-[#1A1A1A] outline-none placeholder:text-[#9CA3AF]"
      />
      <div className="flex items-center justify-between px-5 pb-4 pt-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" className="h-7 w-7 rounded-full border-[#D1CBC0] bg-transparent text-[#6B7280]" size="icon">
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="rounded-full border-[#D1CBC0] bg-transparent px-3.5 py-1 text-[13px] text-[#6B7280]">
            {UI_MESSAGES.home.attach}
          </Button>
          <Button variant="outline" className="rounded-full border-[#D1CBC0] bg-transparent px-3.5 py-1 text-[13px] text-[#6B7280]">
            {UI_MESSAGES.home.theme}
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-lg border-[#D1CBC0] bg-transparent px-2.5 py-1 text-[13px] text-[#6B7280]">
            <MessageSquare className="mr-2 h-4 w-4" />
            {UI_MESSAGES.home.chat}
          </Button>
          <Button
            onClick={onSend}
            className={cn(
              "h-10 w-10 rounded-full",
              canSend ? "bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/90" : "bg-[#1A1A1A]/35 text-white",
            )}
            disabled={!canSend}
          >
            <ArrowUpRight className="h-[18px] w-[18px]" />
          </Button>
        </div>
      </div>
    </div>
  );
}
