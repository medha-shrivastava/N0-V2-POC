export type ChatRole = "user" | "assistant" | "thinking";

export interface ChatFeedItem {
  id: string;
  role: ChatRole;
  title?: string;
  content: string;
  bullets?: string[];
  edits?: string[];
  chips?: string[];
  versionLabel?: string;
}

export const MOCK_CHAT_FEED: ChatFeedItem[] = [
  {
    id: "msg-user-1",
    role: "user",
    title: "Dec 23 at 11:37 AM",
    content:
      "Create a modern, clean, and professional personal portfolio website for a UI/UX Designer with 4+ years of experience. The website should reflect a calm, minimal, and elegant design style with good spacing, soft colors, and strong visual hierarchy.",
  },
  {
    id: "msg-thinking-1",
    role: "thinking",
    title: "Thought for 30s",
    content: "Thinking",
  },
  {
    id: "msg-ai-1",
    role: "assistant",
    content:
      "I'll create a stunning minimal portfolio for a UI/UX Designer with an elegant, calm aesthetic inspired by Scandinavian design principles.",
    bullets: [
      "Warm cream/off-white background with deep charcoal text",
      "Sage green accent for subtle sophistication",
      "Playfair Display for headings, clean Inter for body",
      "Generous whitespace, asymmetric layouts",
      "Smooth fade-in animations",
      "Hero with name & tagline",
      "About section",
      "Skills/expertise",
      "Featured projects showcase",
      "Contact section",
      "Smooth scroll navigation",
    ],
    edits: [
      "Edited App.tsx",
      "Edited index.css",
      "Edited tailwind.config.ts",
      "Edited Navigation.tsx",
      "Edited HeroSection.tsx",
      "Edited AboutSection.tsx",
      "Edited WorkSection.tsx",
      "Edited SkillsSection.tsx",
      "Edited ContactSection.tsx",
    ],
    chips: ["Add Project Images", "Add Contact Form", "Add Scroll Animation"],
    versionLabel: "Refactor styling and routing",
  },
];

