"use client";

import { useQuery } from "@tanstack/react-query";
import { projectsApi } from "../api";
import type { Project } from "../types";

export function useProjects(initialData: Project[]) {
  return useQuery({
    queryKey: ["projects"],
    queryFn: () => projectsApi.list(),
    placeholderData: initialData,
    refetchOnMount: "always",
  });
}
