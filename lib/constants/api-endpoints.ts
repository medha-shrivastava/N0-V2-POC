export const API_ENDPOINTS = {
  auth: { login: "/auth/login" },
  projects: { list: "/projects", byId: (projectId: string) => `/projects/${projectId}` },
} as const;

