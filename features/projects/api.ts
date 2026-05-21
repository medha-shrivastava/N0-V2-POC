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

interface GenerationStreamEvent {
  type: string;
  projectId?: string;
  generationId?: string;
  status?: string;
  progress?: number;
  message?: string;
  delta?: string;
  previewStatus?: string;
  previewUrl?: string;
  error?: string;
  path?: string;
  action?: string;
  summary?: string;
  content?: string;
  code?: string;
  fileContent?: string;
  language?: string;
  timestamp?: string;
}

interface StreamGenerationEventsOptions {
  signal?: AbortSignal;
  onEvent: (event: GenerationStreamEvent) => void;
  onError?: (error: Error) => void;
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
  streamGenerationEvents(projectId: string, generationId: string, options: StreamGenerationEventsOptions) {
    const url = API_ENDPOINTS.projects.generationEvents(projectId, generationId);
    const controller = new AbortController();
    const { signal, onEvent, onError } = options;
    const onAbort = () => controller.abort();
    signal?.addEventListener("abort", onAbort);

    void (async () => {
      try {
        const response = await fetch(url, {
          method: "GET",
          headers: { Accept: "text/event-stream" },
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok || !response.body) throw new Error("Failed to stream generation events");

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const chunks = buffer.split("\n\n");
          buffer = chunks.pop() ?? "";

          for (const chunk of chunks) {
            const lines = chunk.split("\n");
            let eventType = "";
            let data = "";
            for (const rawLine of lines) {
              const line = rawLine.trimEnd();
              if (line.startsWith("event:")) eventType = line.slice(6).trim();
              if (line.startsWith("data:")) data += `${line.slice(5).trim()}\n`;
            }
            const payload = data.trim();
            if (!payload) continue;

            try {
              const parsed = JSON.parse(payload) as GenerationStreamEvent;
              onEvent({ ...parsed, type: getString(parsed.type) || eventType });
            } catch {
              onEvent({ type: eventType || "message.delta", delta: payload, message: payload });
            }
          }
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        onError?.(error instanceof Error ? error : new Error("Generation stream error"));
      }
    })();

    return () => {
      signal?.removeEventListener("abort", onAbort);
      controller.abort();
    };
  },
};
