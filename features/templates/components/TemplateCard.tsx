import type { TemplateItem } from "@/lib/mock/templates";
import { TemplatePreview } from "./TemplatePreview";

interface TemplateCardProps {
  item: TemplateItem;
  onClick: (title: string) => void;
}

export function TemplateCard({ item, onClick }: TemplateCardProps) {
  return (
    <button
      onClick={() => onClick(item.title)}
      className="text-left transition-shadow hover:shadow-lg"
    >
      <TemplatePreview kind={item.kind} />
      <p className="mt-2 text-[14px] font-medium text-[#1A1A1A]">{item.title}</p>
      <p className="text-[12px] text-[#6B7280]">{item.subtitle}</p>
    </button>
  );
}

