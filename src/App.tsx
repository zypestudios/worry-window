import { useState } from "react";
import ModeToggle, { type PreviewMode } from "./components/ModeToggle";
import Onboarding from "./components/Onboarding";
import PanicButton from "./components/PanicButton";
import TrackingDashboard from "./components/TrackingDashboard";
import WindowSettings from "./components/WindowSettings";
import { WorryProvider } from "./context/WorryContext";
import { useOnboarding } from "./hooks/useOnboarding";
import { useWorryWindow, WorryWindowProvider } from "./hooks/useWorryWindow";
import DumpView from "./pages/DumpView";
import LockedView from "./pages/LockedView";
import ReviewView from "./pages/ReviewView";

const App = () => {
  const [mode, setMode] = useState<PreviewMode>("dump");
  const { completed, finish } = useOnboarding();

  return (
    <WorryProvider>
      <WorryWindowProvider>
        <div className="min-h-screen px-4 py-10 sm:px-10 sm:py-12">
          <header className="mx-auto flex w-full max-w-6xl flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Worry Window MVP
              </p>
              <h1 className="font-display text-4xl text-mist sm:text-5xl">
                Put worry on a schedule.
              </h1>
              <p className="max-w-2xl text-base text-slate-300">
                Worry Window is a privacy-first space for capturing anxious thoughts.
                You can dump anything anytime, but you can only review it during your
                15-minute daily window.
              </p>
            </div>
            <ModeToggle mode={mode} onChange={setMode} />
          </header>

          <main className="mx-auto mt-10 grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="flex flex-col gap-6">
              <div className="wavy-divider">
                {!completed ? (
                  <Onboarding onFinish={finish} />
                ) : mode === "dump" ? (
                  <DumpView />
                ) : (
                  <ReviewOrLocked />
                )}
              </div>
            </section>

            <aside className="flex flex-col gap-6">
              <WindowSettings />

              <div className="glass-panel rounded-3xl p-6">
                <h3 className="font-display text-2xl text-mist">During the Window</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li>Review each worry once.</li>
                  <li>Mark it resolved or keep for later.</li>
                  <li>Close the window when time is up.</li>
                </ul>
              </div>

              <TrackingDashboard />

              <PanicButton />
            </aside>
          </main>
        </div>
      </WorryWindowProvider>
    </WorryProvider>
  );
};

export default App;

const ReviewOrLocked = () => {
  const { isOpen } = useWorryWindow();
  return isOpen ? <ReviewView /> : <LockedView />;
};
