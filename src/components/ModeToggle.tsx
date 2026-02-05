import type { ReactNode } from "react";

export type PreviewMode = "dump" | "review";

type ModeToggleProps = {
  mode: PreviewMode;
  onChange: (mode: PreviewMode) => void;
};

const modes: Array<{ id: PreviewMode; label: string; description: string }> = [
  { id: "dump", label: "Dump", description: "Log thoughts" },
  { id: "review", label: "Review", description: "Window only" }
];

const ModeToggle = ({ mode, onChange }: ModeToggleProps) => {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">View</p>
      <div className="flex flex-wrap gap-3">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={mode === item.id}
            className={`tone-pill rounded-full px-4 py-2 text-sm transition-all ${
              mode === item.id
                ? "bg-mist text-slate-900 shadow-soft"
                : "text-slate-200 hover:bg-white/10"
            }`}
          >
            <span className="font-semibold">{item.label}</span>
            <span className="ml-2 text-xs text-slate-500">{item.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModeToggle;

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="font-display text-2xl text-mist">{children}</h2>
);
