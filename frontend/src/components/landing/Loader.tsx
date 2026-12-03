import { useEffect, useState } from "react";
import { Shield } from "./Logo";

export function Loader({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLeaving(true), 1600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onDone, 620);
    return () => clearTimeout(t);
  }, [leaving, onDone]);

  return (
    <div
      data-testid="intro-loader"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-sg-ink-950 ${leaving ? "sg-loader-out" : ""}`}
      role="status"
      aria-label="Loading SecureGov"
    >
      <Shield className="h-24 w-24 sg-glow-pulse rounded-3xl" />
      <div className="mt-6 flex overflow-hidden font-heading text-2xl font-extrabold tracking-tight text-white" aria-hidden="true">
        {"SecureGov".split("").map((c, i) => (
          <span
            key={i}
            className="inline-block animate-[sg-line-up_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards] opacity-0"
            style={{ animationDelay: `${0.9 + i * 0.05}s`, transform: "translateY(110%)" }}
          >
            {c}
          </span>
        ))}
      </div>
      <button
        data-testid="loader-skip-button"
        onClick={() => setLeaving(true)}
        className="absolute bottom-8 font-mono text-xs uppercase tracking-[0.22em] text-sg-violet-300/60 transition-colors hover:text-sg-violet-300"
      >
        Skip intro
      </button>
    </div>
  );
}
