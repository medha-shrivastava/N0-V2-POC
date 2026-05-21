"use client";

import { useMemo } from "react";
import { useProjectFilters } from "../hooks/useProjectFilters";
import { useProjects } from "../hooks/useProjects";
import type { Project, ProjectStatus } from "../types";
import { EmptyState } from "./EmptyState";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectsGrid } from "./ProjectsGrid";
import { ProjectsHeader } from "./ProjectsHeader";

export function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const { data } = useProjects(initialProjects);
  const { search, setSearch, status, setStatus } = useProjectFilters();

  const filtered = useMemo(() => {
    return (data ?? []).filter((project) => {
      const matchStatus = status === "all" || project.status === status;
      const q = search.toLowerCase();
      const matchSearch = !q || project.name.toLowerCase().includes(q) || project.description.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [data, search, status]);

  return (
    <section className="space-y-6">
      <ProjectsHeader />
      <ProjectFilters
        search={search}
        onSearchChange={setSearch}
        status={status as ProjectStatus | "all"}
        onStatusChange={setStatus as (value: ProjectStatus | "all") => void}
      />
      {filtered.length ? <ProjectsGrid projects={filtered} /> : <EmptyState />}
    </section>
  );
}
