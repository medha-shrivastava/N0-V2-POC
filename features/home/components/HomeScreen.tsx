"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projectsApi } from "@/features/projects/api";
import { APP_ROUTES } from "@/lib/constants";
import { UI_MESSAGES } from "@/lib/messages";
import { MOCK_TEMPLATES } from "@/lib/mock/templates";
import { LovableSidebar } from "./LovableSidebar";
import { HomePromptCard } from "./HomePromptCard";

interface HomeScreenProps {
  initialTemplate?: string;
}

export function HomeScreen({ initialTemplate }: HomeScreenProps) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [prompt, setPrompt] = useState(initialTemplate ?? "");
  const [activeTab, setActiveTab] = useState("recent");
  const [submitState, setSubmitState] = useState({ loading: false, error: null as string | null });
  const hasContent = prompt.trim().length > 0;

  useEffect(() => {
    if (initialTemplate) setPrompt(initialTemplate);
  }, [initialTemplate]);

  const handleSend = async () => {
    const value = prompt.trim();
    if (!value || submitState.loading) return;

    setSubmitState({ loading: true, error: null });

    try {
      const project = await projectsApi.createProject({
        name: value,
        seedPrompt: value,
        framework: "nextjs",
        language: "typescript",
      });
      const search = new URLSearchParams({ prompt: value }).toString();
      router.push(`${APP_ROUTES.PROJECT_EDITOR(project.id)}?${search}`);
    } catch (error) {
      setSubmitState({
        loading: false,
        error: error instanceof Error ? error.message : "Failed to fetch",
      });
    }
  };

  const handleTemplateClick = (title: string) => {
    const search = new URLSearchParams({ template: title }).toString();
    router.push(`${APP_ROUTES.HOME}?${search}`);
  };

  return (
    <div className="h-screen overflow-hidden bg-[#fefefe]">
      <div className="flex h-screen">
        <LovableSidebar collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
        <main
          className="relative flex-1 overflow-auto"
          style={{
            backgroundColor: "#FAF8F3",
            backgroundImage:
              "radial-gradient(ellipse 38vw 75vh at 50% 0, rgba(250, 248, 243, 1) 0%, rgba(250, 248, 243, 0.9) 32%, rgba(250, 248, 243, 0.4) 70%, rgba(250, 248, 243, 0) 100%), linear-gradient(to bottom, rgba(250, 248, 243, 1) 0vh, rgba(200, 220, 252, 1) 14vh, rgba(95, 140, 245, 1) 30vh, rgba(110, 150, 245, 1) 38vh, rgba(170, 135, 240, 1) 48vh, rgba(235, 95, 180, 1) 62vh, rgba(255, 85, 110, 1) 78vh, rgba(255, 75, 50, 1) 92vh, rgba(255, 75, 50, 1) 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle at 12% 28%, rgba(255,255,255,0.85) 0 1px, transparent 2px), radial-gradient(circle at 22% 66%, rgba(255,255,255,0.9) 0 1px, transparent 2px), radial-gradient(circle at 56% 70%, rgba(255,255,255,0.78) 0 1px, transparent 2px), radial-gradient(circle at 74% 48%, rgba(255,255,255,0.84) 0 1px, transparent 2px), radial-gradient(circle at 90% 68%, rgba(255,255,255,0.88) 0 1px, transparent 2px)",
            }}
          />
          <div className="mx-auto flex min-h-full w-full max-w-[1360px] flex-col px-8 pb-0 pt-36">
            <button className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[rgba(250,248,243,0.95)] px-[18px] py-2 text-[13px] font-medium text-[#1A1A1A] backdrop-blur">
              <span className="rounded-md bg-[#f9a8d4] px-2 py-[1px] text-[12px] font-semibold text-[#7a0033]">$50</span>
              {UI_MESSAGES.home.giftCta}
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <h1 className="mb-8 text-center font-serif text-[48px] font-bold tracking-tight text-[#1A1A1A]">
              {hasContent ? UI_MESSAGES.home.greetingActive : UI_MESSAGES.home.greetingIdle}
            </h1>

            <HomePromptCard prompt={prompt} onChange={setPrompt} onSend={handleSend} />

            <div className="mt-16 rounded-t-2xl border border-black/10 bg-[#F5F3EE] px-6 pb-8 pt-5">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {[
                    { id: "recent", label: "Recently viewed" },
                    { id: "projects", label: "My projects" },
                    { id: "shared", label: "Shared with me" },
                    { id: "templates", label: "Templates" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-4 py-1.5 text-[13px] transition ${
                        activeTab === tab.id ? "border border-black/10 bg-white shadow-sm" : "text-[#111111]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button onClick={() => router.push(APP_ROUTES.TEMPLATES)} className="inline-flex items-center gap-2 text-sm text-[#374151]">
                  {UI_MESSAGES.home.browseAll}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {MOCK_TEMPLATES.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleTemplateClick(item.title)}
                    className="h-[120px] rounded-xl border border-black/10 bg-white/70 text-left text-[#111] backdrop-blur transition hover:bg-white"
                  >
                    <div className="px-4 pt-3">
                      <p className="text-[14px] font-medium">{item.title}</p>
                      <p className="mt-1 line-clamp-2 text-[12px] text-[#6B7280]">{item.subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
