export const APP_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  TEMPLATES: "/templates",
  PROJECTS: "/projects",
  PROJECT_DETAIL: (projectId: string) => `/projects/${projectId}`,
  PROJECT_EDITOR: (projectId: string) => `/projects/${projectId}/editor`,
} as const;
