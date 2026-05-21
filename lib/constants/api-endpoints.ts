export const API_ENDPOINTS = {
  auth: { login: "/auth/login" },
  projects: {
    list: "/projects",
    create: "/projects",
    byId: (projectId: string) => `/projects/${projectId}`,
    chat: (projectId: string) => `/projects/${projectId}/chat`,
    generations: (projectId: string) => `/projects/${projectId}/generations`,
    generationById: (projectId: string, generationId: string) => `/projects/${projectId}/generations/${generationId}`,
    generationEvents: (projectId: string, generationId: string) => `/projects/${projectId}/generations/${generationId}/events`,
    preview: (projectId: string) => `/projects/${projectId}/preview`,
  },
} as const;
