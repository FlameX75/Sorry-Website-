import { useState, useRef, useCallback } from "react";
import { GIFS, NO_MESSAGES } from "../data/story";

export default function Question({ onYes }) {
  const [noClicks, setNoClicks] = useState(0);
  const [noGone, setNoGone] = useState(false);
  const [noPos, setNoPos] = useState(null); // null = normal flow
  const [hint, setHint] = useState("");
  const noBtnRef = useRef(null);

  const MAX_NO_CLICKS = 5;

  const handleNo = useCallback(() => {
    const next = noClicks + 1;
    setNoClicks(next);

    if (next >= MAX_NO_CLICKS) {
      setNoGone(true);
      setHint('The "Yes" option has left the chat 😌');
      return;
    }

    setHint(NO_MESSAGES[next - 1] || "");

    // Teleport to random position within viewport
    const btnW = 110;
    const btnH = 48;
    const x = btnW / 2 + Math.random() * (window.innerWidth  - btnW - 20);
    const y = btnH / 2 + Math.random() * (window.innerHeight - btnH - 20);
    setNoPos({ x, y });
  }, [noClicks]);

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-24 relative z-10">
      <div className="glass-card card-enter max-w-md w-full p-8 text-center">
        <div className="text-5xl mb-3">😔</div>

        {/* GIF */}
        <div className="gif-avatar mb-5">
          <img
            src={GIFS.question}
            alt="sad puppy"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.innerHTML =
                '<span style="font-size:4rem">🐶</span>';
            }}
          />
        </div>

        <h2
          style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          className="text-2xl text-pink-600 mb-3"
        >
          Are you still angry with me? 🥺
        </h2>
        <p className="text-rose-700 leading-relaxed mb-6">
          I genuinely didn't mean to hurt you.
          <br />
          I'd never want to do that.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="btn-green" onClick={onYes}>
            No, it's okay 💚
          </button>

          {/* The runaway No button */}
          {!noGone && (
            <button
              ref={noBtnRef}
              className="btn-outline"
              onClick={handleNo}
              style={
                noPos
                  ? {
                      position: "fixed",
                      left: noPos.x,
                      top: noPos.y,
                      transform: "translate(-50%, -50%)",
                      zIndex: 500,
                      transition: "left 0.05s, top 0.05s",
                    }
                  : {}
              }
            >
              Yes 😤
            </button>
          )}
        </div>

        {/* Hint message */}
        {hint && (
          <p className="text-pink-400 text-sm mt-5 min-h-[1.4em]">{hint}</p>
        )}
      </div>
    </div>
  );
}
