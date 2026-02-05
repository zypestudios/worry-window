import { useState } from "react";

const slides = [
  {
    title: "Welcome to Worry Window",
    copy: "This is a gentle practice from CBT: you capture worries now, and schedule when you face them.",
    accent: "Schedule your mind"
  },
  {
    title: "Dump anytime",
    copy: "Drop thoughts in the moment. The app locks them until your daily window opens.",
    accent: "No more spirals"
  },
  {
    title: "Review with intention",
    copy: "During your 15-minute window, resolve or keep each worry. Then close the window and return to life.",
    accent: "Timeboxed calm"
  }
];

type OnboardingProps = {
  onFinish: () => void;
};

const Onboarding = ({ onFinish }: OnboardingProps) => {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const handleNext = () => {
    if (index === slides.length - 1) {
      onFinish();
      return;
    }
    setIndex((prev) => prev + 1);
  };

  return (
    <div className="glass-panel flex min-h-[360px] flex-col justify-between rounded-3xl p-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Onboarding</p>
        <h2 className="mt-3 font-display text-3xl text-mist">{slide.title}</h2>
        <p className="mt-3 text-sm text-slate-300">{slide.copy}</p>
        <span className="mt-6 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-200">
          {slide.accent}
        </span>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <span
              key={idx}
              className={`h-2 w-6 rounded-full ${
                idx === index ? "bg-mint" : "bg-white/10"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={handleNext}
          className="rounded-full bg-glow px-5 py-2 text-xs font-semibold text-slate-900 shadow-soft"
        >
          {index === slides.length - 1 ? "Get started" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
