import { Suspense } from "react";
import { projectsApi } from "@/features/projects/api";
import { ProjectsClient } from "@/features/projects/components/ProjectsClient";

export default async function ProjectsPage() {
  const projects = await projectsApi.list();
  return (
    <Suspense fallback={<div className="text-sm text-muted-foreground">Loading projects...</div>}>
      <ProjectsClient initialProjects={projects} />
    </Suspense>
  );
}
