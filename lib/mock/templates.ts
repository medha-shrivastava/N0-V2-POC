export interface TemplateItem {
  id: string;
  title: string;
  subtitle: string;
  kind: "ecommerce" | "architect" | "personal-blog" | "fashion-blog" | "landing" | "event" | "photographer" | "lifestyle";
}

export const MOCK_TEMPLATES: TemplateItem[] = [
  { id: "tpl-1", title: "Ecommerce store", subtitle: "Split layout storefront template", kind: "ecommerce" },
  { id: "tpl-2", title: "Architect portfolio", subtitle: "Dark, minimal case-study layout", kind: "architect" },
  { id: "tpl-3", title: "Personal blog", subtitle: "Editorial writing-first experience", kind: "personal-blog" },
  { id: "tpl-4", title: "Fashion blog", subtitle: "Stylish magazine grid and cards", kind: "fashion-blog" },
  { id: "tpl-5", title: "Visual landing page", subtitle: "High-impact hero and CTA stack", kind: "landing" },
  { id: "tpl-6", title: "Event platform", subtitle: "Schedule-focused event pages", kind: "event" },
  { id: "tpl-7", title: "Photographer blog", subtitle: "Colorful visual gallery layout", kind: "photographer" },
  { id: "tpl-8", title: "Lifestyle Blog", subtitle: "Soft content cards and stories", kind: "lifestyle" },
];

