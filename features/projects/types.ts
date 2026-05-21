export type ProjectStatus = "active" | "draft" | "archived";
export type ProjectType = "web" | "mobile" | "ai";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  type: ProjectType;
  updatedAt: string;
  members: number;
}
