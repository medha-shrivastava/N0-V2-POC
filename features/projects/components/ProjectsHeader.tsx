import { Button } from "@/components/ui/button";

export function ProjectsHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold">Projects</h1>
        <p className="text-sm text-muted-foreground">Manage and track your active workspaces.</p>
      </div>
      <Button>New Project</Button>
    </div>
  );
}
