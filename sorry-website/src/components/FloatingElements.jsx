
import { useEffect, useRef } from "react";
import { FLOAT_EMOJIS } from "../data/story";

export default function FloatingElements() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function spawnFloater() {
      const el = document.createElement("div");
      el.className = "floater";
      el.textContent =
        FLOAT_EMOJIS[Math.floor(Math.random() * FLOAT_EMOJIS.length)];
      const size = 0.9 + Math.random() * 1.3;
      const duration = 6 + Math.random() * 9;
      const delay = Math.random() * 1.5;
      el.style.cssText = `
        left: ${Math.random() * 100}vw;
        font-size: ${size}rem;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
      container.appendChild(el);
      setTimeout(() => el.remove(), (duration + delay + 1) * 1000);
    }

    // Seed initial floaters
    for (let i = 0; i < 6; i++) {
      setTimeout(spawnFloater, i * 250);
    }

    const interval = setInterval(spawnFloater, 900);
    return () => clearInterval(interval);
  }, []);

  return <div ref={containerRef} aria-hidden="true" />;
}
