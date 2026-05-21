import { EditorScreen } from "@/features/projects/components/editor/EditorScreen";
import { MOCK_CHAT_FEED, type ChatFeedItem } from "@/lib/mock/chat-feed";

const MOCK_PROJECT = {
  id: "3e6ba108-9c87-4c6d-9260-b4098ba7b9a2",
  name: "Elegant Portfolio",
  seedPrompt:
    "Create a modern, clean, and professional personal portfolio website for a UI/UX Designer with 4+ years of experience.",
  framework: "nextjs",
  language: "typescript",
  previewUrl: "https://preview-alpha.n0.dev/...",
  chat_id: "915e476c-5779-46b8-bb89-07ed806b5d46",
} as const;

interface ProjectEditorPageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProjectEditorPage({ searchParams }: ProjectEditorPageProps) {
  const params = (await searchParams) ?? {};
  const promptParam = params.prompt;
  const prompt = Array.isArray(promptParam) ? promptParam[0] : promptParam;

  const firstUserMessage: ChatFeedItem = {
    id: "msg-user-prompt",
    role: "user",
    title: "Dec 23 at 11:37 AM",
    content: prompt?.trim() || MOCK_PROJECT.seedPrompt,
  };

  const feed = [firstUserMessage, ...MOCK_CHAT_FEED.filter((item) => item.role !== "user")];
  return <EditorScreen project={MOCK_PROJECT} feed={feed} />;
}
