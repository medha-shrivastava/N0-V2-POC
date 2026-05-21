"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Topbar() {
  return (
    <header className="flex h-14 items-center justify-between border-b px-6">
      <p className="text-sm font-medium">Lovable Clone</p>
      <Avatar className="h-8 w-8">
        <AvatarFallback>MC</AvatarFallback>
      </Avatar>
    </header>
  );
}
