export const PageLoader = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center px-4"
    >
      <div className="flex flex-col items-center gap-3">
        <div
          aria-hidden="true"
          className="w-8 h-8 rounded-full border-2 border-white/15 border-t-accent-secondary animate-spin"
        />
        <span className="text-xs font-mono uppercase tracking-widest text-text-secondary">
          Loading Page...
        </span>
      </div>
    </div>
  );
};
