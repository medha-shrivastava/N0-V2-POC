import { API_ENDPOINTS } from "@/lib/constants";
import { apiClient } from "@/lib/http/api";
import { projectListSchema, projectSchema } from "./schemas/project.schema";
import type { ChatFeedItem } from "@/lib/mock/chat-feed";
import type { Project, ProjectStatus, ProjectType } from "./types";

interface CreateProjectInput {
  name: string;
  seedPrompt: string;
  framework: string;
  language: string;
}

interface EditorProject {
  id: string;
  name: string;
  seedPrompt: string;
  framework: string;
  language: string;
  previewUrl: string;
  chat_id: string;
}

interface StartGenerationInput {
  prompt: string;
  mode: "chat";
  context: {
    targetFramework: string;
    targetLanguage: string;
  };
}

interface Generation {
  id: string;
  projectId: string;
  status: string;
  progress: number;
  startedAt: string;
  completedAt: string | null;
  error: string | null;
}

interface PreviewState {
  status: string;
  previewUrl: string;
  lastBuiltAt: string | null;
}

const projectStatuses: ProjectStatus[] = ["active", "draft", "archived"];
const projectTypes: ProjectType[] = ["web", "mobile", "ai"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function getNumber(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function getProjectPayload(payload: unknown): unknown | null {
  if (!isRecord(payload)) return payload ?? null;
  if ("project" in payload) return payload.project;
  if ("data" in payload) return payload.data;
  return payload;
}

function getProjectListPayload(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) return [];
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload.data)) return payload.data;
  return [];
}

function getProjectStatus(value: unknown, previewStatus: unknown): ProjectStatus {
  if (typeof value === "string" && projectStatuses.includes(value as ProjectStatus)) return value as ProjectStatus;
  return previewStatus === "ready" ? "active" : "draft";
}

function getProjectType(value: unknown, framework: unknown): ProjectType {
  if (typeof value === "string" && projectTypes.includes(value as ProjectType)) return value as ProjectType;
  return framework === "ai" ? "ai" : "web";
}

function mapProjectToListProject(payload: unknown): Project {
  const project = isRecord(payload) ? payload : {};
  const seedPrompt = getString(project.seedPrompt);
  const description = getString(project.description) || seedPrompt;

  return projectSchema.parse({
    id: getString(project.id),
    name: getString(project.name) || getString(project.title),
    description,
    status: getProjectStatus(project.status, project.previewStatus),
    type: getProjectType(project.type ?? project.category, project.framework),
    updatedAt: getString(project.updatedAt),
    members: getNumber(project.members),
  });
}

function mapProjectToEditorProject(payload: unknown, fallbackProjectId = ""): EditorProject {
  const project = isRecord(payload) ? payload : {};
  const seedPrompt = getString(project.seedPrompt) || getString(project.description);
  const chatId = getString(project.chatId) || getString(project.chat_id);

  return {
    id: getString(project.id) || fallbackProjectId,
    name: getString(project.name) || getString(project.title),
    seedPrompt,
    framework: getString(project.framework) || "nextjs",
    language: getString(project.language) || "typescript",
    previewUrl: getString(project.previewUrl),
    chat_id: chatId,
  };
}

function mapChatMessage(payload: unknown): ChatFeedItem {
  const message = isRecord(payload) ? payload : {};
  const role = message.role === "assistant" || message.role === "thinking" ? message.role : "user";

  return {
    id: getString(message.id),
    role,
    title: getString(message.createdAt) || undefined,
    content: getString(message.content),
  };
}

export const projectsApi = {
  async createProject(input: CreateProjectInput): Promise<EditorProject> {
    const response = await apiClient.post<unknown>(API_ENDPOINTS.projects.create, input);
    return mapProjectToEditorProject(getProjectPayload(response.data));
  },
  async list(): Promise<Project[]> {
    const response = await apiClient.get<unknown>(API_ENDPOINTS.projects.list);
    return projectListSchema.parse(getProjectListPayload(response.data).map(mapProjectToListProject));
  },
  async getById(projectId: string): Promise<Project | null> {
    const response = await apiClient.get<unknown>(API_ENDPOINTS.projects.byId(projectId));
    const project = getProjectPayload(response.data);
    return project ? mapProjectToListProject(project) : null;
  },
  async getEditorProject(projectId: string): Promise<EditorProject | null> {
    const response = await apiClient.get<unknown>(API_ENDPOINTS.projects.byId(projectId));
    const project = getProjectPayload(response.data);
    return project ? mapProjectToEditorProject(project, projectId) : null;
  },
  async getChat(projectId: string): Promise<ChatFeedItem[]> {
    const response = await apiClient.get<unknown>(API_ENDPOINTS.projects.chat(projectId));
    const payload = response.data;
    const messages = isRecord(payload) && Array.isArray(payload.messages) ? payload.messages : [];
    return messages.map(mapChatMessage);
  },
  async startGeneration(projectId: string, input: StartGenerationInput): Promise<Generation | null> {
    const response = await apiClient.post<unknown>(API_ENDPOINTS.projects.generations(projectId), input);
    const payload = isRecord(response.data) && isRecord(response.data.generation) ? response.data.generation : null;
    if (!payload) return null;
    return {
      id: getString(payload.id),
      projectId: getString(payload.projectId),
      status: getString(payload.status),
      progress: getNumber(payload.progress),
      startedAt: getString(payload.startedAt),
      completedAt: getString(payload.completedAt) || null,
      error: getString(payload.error) || null,
    };
  },
  async getPreview(projectId: string): Promise<PreviewState | null> {
    const response = await apiClient.get<unknown>(API_ENDPOINTS.projects.preview(projectId));
    const payload = isRecord(response.data) ? response.data : null;
    if (!payload) return null;
    return {
      status: getString(payload.status),
      previewUrl: getString(payload.previewUrl),
      lastBuiltAt: getString(payload.lastBuiltAt) || null,
    };
  },
};
