import { useEffect } from "react";
import { GIFS, CONFETTI_COLORS } from "../data/story";

function shootConfetti() {
  for (let i = 0; i < 90; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";

    const size = 6 + Math.random() * 9;
    const isCircle = Math.random() > 0.45;
    const duration = 1.6 + Math.random() * 2.8;
    const delay = Math.random() * 1.0;

    el.style.cssText = `
      left: ${Math.random() * 100}vw;
      top: -12px;
      width: ${size}px;
      height: ${size}px;
      background: ${CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]};
      border-radius: ${isCircle ? "50%" : "2px"};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    document.body.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay + 0.5) * 1000);
  }
}

export default function FinalScreen({ onReplay }) {
  useEffect(() => {
    shootConfetti();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-24 relative z-10">
      <div className="glass-card card-enter max-w-sm w-full p-8 text-center">
        {/* Pulsing hearts */}
        <div className="heart-pulse text-5xl mb-3">💕</div>

        {/* Happy GIF */}
        <div className="gif-avatar" style={{ width: 200, height: 200, borderColor: "#a7f3d0" }}>
          <img
            src={GIFS.final}
            alt="happy celebration"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.innerHTML =
                '<span style="font-size:5rem">🥰</span>';
            }}
          />
        </div>

        <h2
          style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          className="text-3xl text-pink-600 mt-5 mb-3"
        >
          Thank you 🥰
        </h2>

        <p className="text-rose-700 leading-relaxed mb-2">
          You're literally the sweetest.
          <br />
          And I promise next time this wont happen. Ever.
        </p>

        <p className="text-pink-400 text-sm mb-6">
          Thank you for giving me a chance to explain. 🌸
        </p>

        <button className="btn-pink w-full justify-center" onClick={onReplay}>
          🔄 Replay
        </button>
      </div>
    </div>
  );
}
