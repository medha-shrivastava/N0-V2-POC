import type { TemplateItem } from "@/lib/mock/templates";

function Block({ className }: { className: string }) {
  return <div className={className} />;
}

export function TemplatePreview({ kind }: { kind: TemplateItem["kind"] }) {
  if (kind === "architect") {
    return (
      <div className="h-[120px] rounded-xl bg-[#171717] p-3">
        <Block className="mb-2 h-3 w-16 rounded bg-white/30" />
        <Block className="h-20 rounded bg-white/10" />
      </div>
    );
  }
  if (kind === "ecommerce") {
    return (
      <div className="grid h-[120px] grid-cols-2 gap-2 rounded-xl bg-white p-2">
        <Block className="rounded bg-[#f1f5f9]" />
        <div className="space-y-2">
          <Block className="h-5 rounded bg-[#e2e8f0]" />
          <Block className="h-5 rounded bg-[#e2e8f0]" />
          <Block className="h-5 rounded bg-[#e2e8f0]" />
        </div>
      </div>
    );
  }
  if (kind === "photographer") {
    return (
      <div className="grid h-[120px] grid-cols-4 gap-1 rounded-xl bg-white p-1">
        {["#f43f5e", "#0ea5e9", "#22c55e", "#f59e0b", "#a855f7", "#14b8a6", "#ef4444", "#6366f1"].map((c) => (
          <div key={c} className="rounded" style={{ backgroundColor: c }} />
        ))}
      </div>
    );
  }
  if (kind === "landing") {
    return (
      <div className="h-[120px] rounded-xl bg-[linear-gradient(135deg,#5b21b6,#9333ea,#c084fc)] p-3">
        <Block className="mb-2 h-4 w-24 rounded bg-white/35" />
        <Block className="h-7 w-16 rounded bg-white/25" />
      </div>
    );
  }
  if (kind === "fashion-blog") {
    return (
      <div className="h-[120px] rounded-xl bg-[#fff7ed] p-2">
        <div className="grid h-full grid-cols-3 gap-2">
          <Block className="rounded bg-[#fecdd3]" />
          <Block className="rounded bg-[#fde68a]" />
          <Block className="rounded bg-[#c4b5fd]" />
        </div>
      </div>
    );
  }
  if (kind === "event") {
    return (
      <div className="h-[120px] rounded-xl bg-[#f8fafc] p-3">
        <Block className="mb-2 h-4 w-20 rounded bg-[#cbd5e1]" />
        <div className="space-y-1.5">
          <Block className="h-4 rounded bg-[#e2e8f0]" />
          <Block className="h-4 rounded bg-[#e2e8f0]" />
          <Block className="h-4 rounded bg-[#e2e8f0]" />
        </div>
      </div>
    );
  }
  if (kind === "lifestyle") {
    return (
      <div className="h-[120px] rounded-xl bg-[#f0fdf4] p-3">
        <Block className="mb-2 h-4 w-24 rounded bg-[#86efac]" />
        <Block className="h-16 rounded bg-[#dcfce7]" />
      </div>
    );
  }
  return (
    <div className="h-[120px] rounded-xl bg-white p-3">
      <Block className="mb-2 h-4 w-20 rounded bg-[#d1d5db]" />
      <Block className="h-16 rounded bg-[#e5e7eb]" />
    </div>
  );
}

