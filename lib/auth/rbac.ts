export type WorkspaceRole = "owner" | "admin" | "member" | "viewer";
export type ProjectRole = "admin" | "editor" | "viewer";

export const WORKSPACE_PERMISSIONS: Record<WorkspaceRole, string[]> = {
  owner: ["*"],
  admin: ["projects:read", "projects:write"],
  member: ["projects:read", "projects:write"],
  viewer: ["projects:read"],
};

export const PROJECT_PERMISSIONS: Record<ProjectRole, string[]> = {
  admin: ["project:read", "project:write"],
  editor: ["project:read", "project:write"],
  viewer: ["project:read"],
};

