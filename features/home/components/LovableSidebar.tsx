"use client";

import Link from "next/link";
import { APP_ROUTES } from "@/lib/constants";
import { UI_MESSAGES } from "@/lib/messages";
import {
  ChevronDown,
  Compass,
  Home,
  Layers3,
  LayoutTemplate,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Star,
  UserRound,
} from "@/components/icons";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

interface LovableSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { icon: Home, label: UI_MESSAGES.home.navHome, href: APP_ROUTES.HOME },
  { icon: Search, label: UI_MESSAGES.home.navSearch, href: APP_ROUTES.PROJECTS },
  { icon: Layers3, label: UI_MESSAGES.home.navAllProjects, href: APP_ROUTES.PROJECTS },
  { icon: Star, label: UI_MESSAGES.home.navStarred, href: APP_ROUTES.PROJECTS },
  { icon: UserRound, label: UI_MESSAGES.home.navShared, href: APP_ROUTES.PROJECTS },
  { icon: Compass, label: UI_MESSAGES.home.navDiscover, href: APP_ROUTES.PROJECTS },
  { icon: LayoutTemplate, label: UI_MESSAGES.home.navTemplates, href: APP_ROUTES.TEMPLATES },
];

export function LovableSidebar({ collapsed, onToggle }: LovableSidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-black/10 bg-[#F9F8F6] p-3 transition-[width] duration-300",
        collapsed ? "w-14" : "w-[240px]",
      )}
    >
      <div className="mb-4 flex items-center justify-between px-1">
        <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#fb7185] via-[#ec4899] to-[#a855f7] text-sm font-semibold text-white">
          L
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 p-0 text-[#9CA3AF] hover:bg-transparent"
          onClick={onToggle}
        >
          {collapsed ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <PanelLeftClose className="h-[18px] w-[18px]" />}
        </Button>
      </div>

      {!collapsed && (
        <div className="mb-4 flex items-center justify-between rounded-lg border border-[#E8E6E1] bg-white px-[14px] py-[10px]">
          <div className="flex items-center gap-2.5">
            <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-gradient-to-br from-[#fb7185] to-[#ef4444] text-[11px] font-semibold text-white">
              S
            </span>
            <span className="text-[13px] font-medium text-[#1A1A1A]">{UI_MESSAGES.home.workspaceName}</span>
          </div>
          <ChevronDown className="h-4 w-4 text-[#9CA3AF]" />
        </div>
      )}

      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-2.5 rounded-md px-[10px] py-[7px] text-[14px] text-[#374151] hover:bg-[#F0EEE9]"
          >
            <item.icon className="h-4 w-4 shrink-0 text-[#6B7280]" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="mt-auto space-y-3">
        {!collapsed && (
          <>
            <div className="rounded-lg bg-[#F0EEE9] px-[14px] py-3">
              <p className="text-[13px] font-semibold text-[#1A1A1A]">{UI_MESSAGES.home.shareLovable}</p>
              <p className="text-[11px] text-[#9CA3AF]">{UI_MESSAGES.home.shareCredits}</p>
            </div>
            <div className="rounded-lg bg-[#F0EEE9] px-[14px] py-3">
              <p className="text-[13px] font-semibold text-[#1A1A1A]">{UI_MESSAGES.home.upgrade}</p>
              <p className="text-[11px] text-[#9CA3AF]">{UI_MESSAGES.home.upgradeSubtext}</p>
            </div>
          </>
        )}
        {!collapsed && (
          <div className="flex items-center gap-2 px-[2px] pb-1 pt-1">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1F2937] text-[12px] font-semibold text-white">N</span>
            <span className="text-[13px] text-[#374151]">{UI_MESSAGES.home.inbox}</span>
          </div>
        )}
      </div>
    </aside>
  );
}

