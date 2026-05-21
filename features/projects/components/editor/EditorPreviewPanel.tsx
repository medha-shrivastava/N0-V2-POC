"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Clock3, Grid2x2 } from "lucide-react";
import { LOADING_SLIDES } from "@/lib/mock/loading-slides";
import { UI_MESSAGES } from "@/lib/messages";

interface EditorPreviewPanelProps {
  previewUrl: string;
}

function MockVisual({ slideIndex }: { slideIndex: number }) {
  if (slideIndex === 1) {
    return (
      <div className="h-[220px] bg-[linear-gradient(120deg,#121826_0%,#1f2937_45%,#7c3aed_100%)] p-4">
        <div className="h-full rounded-xl bg-black/60 p-3">
          <div className="mb-3 h-4 w-24 rounded bg-white/20" />
          <div className="space-y-2">
            <div className="h-10 rounded bg-white/15" />
            <div className="h-10 rounded bg-white/15" />
            <div className="h-10 rounded bg-white/15" />
          </div>
        </div>
      </div>
    );
  }
  if (slideIndex === 2) {
    return (
      <div className="h-[220px] bg-[linear-gradient(130deg,#111827_0%,#1d4ed8_35%,#f43f5e_100%)] p-4">
        <div className="grid h-full grid-cols-[120px_1fr] gap-3 rounded-xl bg-black/65 p-3">
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-white/25" />
            <div className="h-4 w-4/5 rounded bg-white/25" />
            <div className="h-4 w-3/5 rounded bg-white/25" />
          </div>
          <div className="rounded bg-white/10" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-[220px] bg-[linear-gradient(130deg,#1E1B4B_0%,#7C3AED_55%,#A855F7_100%)] p-4">
      <div className="h-full rounded-xl bg-white/90 p-3">
        <div className="mb-3 h-4 w-32 rounded bg-[#dbeafe]" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-12 rounded bg-[#eef2ff]" />
          <div className="h-12 rounded bg-[#eef2ff]" />
          <div className="h-12 rounded bg-[#eef2ff]" />
          <div className="h-12 rounded bg-[#eef2ff]" />
        </div>
      </div>
    </div>
  );
}

export function EditorPreviewPanel({ previewUrl }: EditorPreviewPanelProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [dotIndex, setDotIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const slide = useMemo(() => LOADING_SLIDES[slideIndex], [slideIndex]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % LOADING_SLIDES.length);
      setDotIndex((prev) => (prev + 1) % 8);
    }, 2500);
    const readyId = window.setTimeout(() => setReady(true), 8000);
    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(readyId);
    };
  }, []);

  useEffect(() => {
    if (previewUrl) setReady(true);
  }, [previewUrl]);

  if (ready && previewUrl) {
    return (
      <div className="h-[calc(100vh-48px)] flex-1 overflow-hidden bg-white">
        <iframe title="Project preview" src={previewUrl} className="h-full w-full border-0" />
      </div>
    );
  }

  return (
    <div className="relative flex h-[calc(100vh-48px)] flex-1 flex-col items-center justify-start bg-[#F8F7F5] pt-20">
      <div className="mb-12 flex items-center gap-2">
        <Clock3 className="h-[15px] w-[15px] text-[#9CA3AF]" />
        <span className="text-[13px] text-[#9CA3AF]">{UI_MESSAGES.editor.gettingReady}</span>
      </div>

      <div className="w-[360px] overflow-hidden rounded-2xl bg-white shadow-[0_4px_32px_rgba(0,0,0,0.08)]">
        <MockVisual slideIndex={slideIndex} />
        <div className="p-5">
          <h3 className="text-[17px] font-semibold text-[#1A1A1A]">{slide.title}</h3>
          <p className="mt-1 text-[13px] leading-[1.5] text-[#6B7280]">{slide.description}</p>
        </div>
      </div>

      <div className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-2">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={`dot-${index}`} className={`h-1.5 w-1.5 rounded-full ${dotIndex === index ? "bg-[#1A1A1A]" : "bg-[#D1D5DB]"}`} />
        ))}
      </div>

      <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2">
        <button className="grid h-8 w-8 place-items-center rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
          <ChevronUp className="h-4 w-4 text-[#6B7280]" />
        </button>
        <button className="grid h-8 w-8 place-items-center rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
          <Grid2x2 className="h-4 w-4 text-[#6B7280]" />
        </button>
        <button className="grid h-8 w-8 place-items-center rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
          <ChevronDown className="h-4 w-4 text-[#6B7280]" />
        </button>
      </div>
    </div>
  );
}
