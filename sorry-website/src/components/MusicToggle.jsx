import { useState, useRef } from "react";
import bgMusic from "../assets/bg-music.mp3"; // ← change filename if needed

export default function MusicToggle() {
  const [playing, setPlaying] = useState(true);
  const audioRef = useRef(null);

  function toggle() {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={bgMusic} loop autoPlay />
      <button
        className="music-toggle"
        onClick={toggle}
        title={playing ? "Pause music" : "Play music"}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? "🎵" : "🔇"}
      </button>
    </>
  );
}