import { useMemo, useState } from "react";
import { SectionTitle } from "../components/ModeToggle";
import { useWorry } from "../context/WorryContext";
import { useWorryWindow } from "../hooks/useWorryWindow";

const quickTags = ["Work", "Health", "Family", "Money", "Future", "Other"];

const formatTime = (timestamp: number) =>
  new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const DumpView = () => {
  const { entries, addWorry } = useWorry();
  const { isOpen } = useWorryWindow();
  const [text, setText] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [released, setReleased] = useState(false);

  const recentEntries = useMemo(() => entries.slice(0, 4), [entries]);
  const latestEntry = entries[0];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    addWorry({ text, tags: selectedTags.length ? selectedTags : undefined });
    setText("");
    setSelectedTags([]);
    setReleased(true);
    window.setTimeout(() => setReleased(false), 900);
  };

  const canSubmit = text.trim().length > 0;

  return (
    <div className="glass-panel rounded-3xl p-8 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle>Worry Dump</SectionTitle>
        <span className="rounded-full bg-mint/20 px-3 py-1 text-xs uppercase tracking-[0.25em] text-mint">
          Always Open
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-300">
        Capture the thought quickly. You cannot read it again until your
        scheduled window.
      </p>

      <div className="mt-6">
        <label className="text-xs uppercase tracking-[0.3em] text-slate-400" htmlFor="dump-input">
          What is looping right now?
        </label>
        <textarea
          id="dump-input"
          rows={6}
          placeholder="I keep replaying the conversation..."
          value={text}
          onChange={(event) => setText(event.target.value)}
          className={`mt-3 w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-mist placeholder:text-slate-500 focus:border-mint/60 focus:outline-none ${
            released ? "release-glow" : ""
          }`}
        />
        <p className={`mt-2 text-xs text-mint/80 transition ${released ? "opacity-100" : "opacity-0"}`}>
          Released. You’ll see it during your window.
        </p>
      </div>

      <div className="mt-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tone tags</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {quickTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`tone-pill rounded-full px-3 py-1 text-xs transition ${
                  active ? "bg-mist text-slate-900" : "text-slate-200 hover:bg-white/10"
                }`}
                aria-pressed={active}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className={`rounded-full px-6 py-3 text-sm font-semibold shadow-soft transition ${
            canSubmit
              ? "bg-glow text-slate-900 hover:-translate-y-0.5"
              : "cursor-not-allowed bg-white/10 text-slate-500"
          }`}
        >
          Release It
        </button>
        <p className="text-xs text-slate-400">
          You&apos;ll be able to review during your 15-minute worry window.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Recent dumps</p>
          <span className="text-xs text-slate-500">{entries.length} total</span>
        </div>
        {recentEntries.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No worries logged yet.</p>
        ) : isOpen ? (
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {recentEntries.map((entry) => (
              <li key={entry.id} className="flex items-start justify-between gap-3">
                <span className="line-clamp-2">{entry.text}</span>
                <span className="text-xs text-slate-500">{formatTime(entry.createdAt)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-400">
            <p className="uppercase tracking-[0.3em] text-slate-500">Locked</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span>{entries.length} hidden thoughts</span>
              <span>{latestEntry ? `Last dump ${formatTime(latestEntry.createdAt)}` : "No entries yet"}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DumpView;
