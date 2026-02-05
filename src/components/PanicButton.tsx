const PanicButton = () => {
  return (
    <div className="glass-panel rounded-3xl p-6">
      <h3 className="font-display text-2xl text-mist">Need support now?</h3>
      <p className="mt-3 text-sm text-slate-300">
        If you are in crisis or feeling unsafe, reach out to trusted support. You are not alone.
      </p>
      <div className="mt-5 space-y-3 text-sm text-slate-200">
        <p>
          <span className="text-slate-400">U.S. & Canada:</span> Call or text 988 for the Suicide & Crisis Lifeline.
        </p>
        <p>
          <span className="text-slate-400">Outside U.S.:</span> Visit your local emergency number or international helpline directory.
        </p>
      </div>
      <a
        className="mt-5 inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-200 transition hover:bg-white/10"
        href="https://www.iasp.info/resources/Crisis_Centres/"
        target="_blank"
        rel="noreferrer"
      >
        Find local helplines
      </a>
    </div>
  );
};

export default PanicButton;
