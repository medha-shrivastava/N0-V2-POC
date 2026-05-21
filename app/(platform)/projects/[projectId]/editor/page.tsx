import { EditorScreen } from "@/features/projects/components/editor/EditorScreen";
import { projectsApi } from "@/features/projects/api";
import type { ChatFeedItem } from "@/lib/mock/chat-feed";

interface ProjectEditorPageProps {
  params?: Promise<{ projectId: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProjectEditorPage({ params, searchParams }: ProjectEditorPageProps) {
  const routeParams = await params;
  const queryParams = (await searchParams) ?? {};
  const projectId = routeParams?.projectId ?? "";
  const promptParam = queryParams.prompt;
  const prompt = Array.isArray(promptParam) ? promptParam[0] : promptParam;
  const project = await projectsApi.getEditorProject(projectId);
  const chatFeed = await projectsApi.getChat(projectId).catch(() => []);
  const editorProject = project ?? {
    id: projectId,
    name: "",
    seedPrompt: "",
    framework: "nextjs",
    language: "typescript",
    previewUrl: "",
    chat_id: "",
  };

  const firstUserMessage: ChatFeedItem = {
    id: "msg-user-prompt",
    role: "user",
    title: "Dec 23 at 11:37 AM",
    content: prompt?.trim() || editorProject.seedPrompt,
  };

  const feed = prompt?.trim() ? [firstUserMessage, ...chatFeed.filter((item) => item.role !== "user")] : chatFeed;
  return <EditorScreen project={editorProject} feed={feed} />;
}
