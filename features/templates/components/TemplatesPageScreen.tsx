"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LovableSidebar } from "@/features/home/components/LovableSidebar";
import { UI_MESSAGES } from "@/lib/messages";
import { APP_ROUTES } from "@/lib/constants";
import { MOCK_TEMPLATES } from "@/lib/mock/templates";
import { TemplateCard } from "./TemplateCard";

export function TemplatesPageScreen() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleTemplateClick = (title: string) => {
    const search = new URLSearchParams({ template: title }).toString();
    router.push(`${APP_ROUTES.HOME}?${search}`);
  };

  return (
    <div className="h-screen overflow-hidden bg-[#fefefe]">
      <div className="flex h-screen">
        <LovableSidebar collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
        <main className="flex-1 overflow-auto bg-[#FAFAF8] p-8">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <h1 className="text-[28px] font-bold text-[#1A1A1A]">{UI_MESSAGES.home.templatesHeading}</h1>
              <p className="mt-1 text-sm text-[#6B7280]">{UI_MESSAGES.home.templatesSubtitle}</p>
            </div>
            <button className="inline-flex items-center gap-1 text-sm text-[#374151]">
              {UI_MESSAGES.home.viewAll}
              <span>›</span>
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {MOCK_TEMPLATES.map((item) => (
              <TemplateCard key={item.id} item={item} onClick={handleTemplateClick} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

