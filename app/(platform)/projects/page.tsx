import { Suspense } from "react";
import { ProjectsClient } from "@/features/projects/components/ProjectsClient";
import type { Project } from "@/features/projects/types";

export default function ProjectsPage() {
  const projects: Project[] = [];
  return (
    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading projects...</div>}>
      <ProjectsClient initialProjects={projects} />
    </Suspense>
  );
}
