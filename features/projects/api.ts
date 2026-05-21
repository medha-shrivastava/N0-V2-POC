import { projectListSchema } from "./schemas/project.schema";
import type { Project } from "./types";

const MOCK_PROJECTS: Project[] = [
  { id: "p1", name: "Marketing Site Revamp", description: "Redesign landing and pricing.", status: "active", type: "web", updatedAt: "2026-05-18", members: 5 },
  { id: "p2", name: "Mobile Onboarding", description: "Improve first-run experience.", status: "draft", type: "mobile", updatedAt: "2026-05-15", members: 3 },
  { id: "p3", name: "Prompt Studio", description: "Internal AI workflow tooling.", status: "active", type: "ai", updatedAt: "2026-05-19", members: 7 },
  { id: "p4", name: "Legacy Cleanup", description: "Archive deprecated assets.", status: "archived", type: "web", updatedAt: "2026-05-10", members: 2 }
];

export const projectsApi = {
  async list(): Promise<Project[]> {
    return projectListSchema.parse(MOCK_PROJECTS);
  },
  async getById(projectId: string): Promise<Project | null> {
    return MOCK_PROJECTS.find((p) => p.id === projectId) ?? null;
  }
};
