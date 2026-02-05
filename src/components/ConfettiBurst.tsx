import { useEffect, useState } from "react";

const pieces = Array.from({ length: 18 }, (_, index) => index);

const ConfettiBurst = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    const id = window.setTimeout(() => setActive(false), 1200);
    return () => window.clearTimeout(id);
  }, []);

  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((piece) => (
        <span
          key={piece}
          className="confetti-piece"
          style={{
            left: `${5 + piece * 5}%`,
            animationDelay: `${(piece % 6) * 0.05}s`
          }}
        />
      ))}
    </div>
  );
};

export default ConfettiBurst;
