import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProjectStatus } from "../types";

const TABS: Array<ProjectStatus | "all"> = ["all", "active", "draft", "archived"];

export function ProjectFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  status: ProjectStatus | "all";
  onStatusChange: (value: ProjectStatus | "all") => void;
}) {
  return (
    <div className="space-y-3">
      <Input value={search} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search projects" />
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <Button key={tab} size="sm" variant={tab === status ? "default" : "outline"} onClick={() => onStatusChange(tab)}>
            {tab}
          </Button>
        ))}
      </div>
    </div>
  );
}

