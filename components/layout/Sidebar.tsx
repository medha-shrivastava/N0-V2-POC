"use client";

import Link from "next/link";
import { APP_ROUTES } from "@/lib/constants";

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-background p-4">
      <p className="mb-4 text-sm font-semibold">Workspace</p>
      <nav className="space-y-2 text-sm">
        <Link className="block rounded px-2 py-1 hover:bg-muted" href={APP_ROUTES.DASHBOARD}>Dashboard</Link>
        <Link className="block rounded px-2 py-1 hover:bg-muted" href={APP_ROUTES.PROJECTS}>Projects</Link>
      </nav>
    </aside>
  );
}
