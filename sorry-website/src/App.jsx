import { useState } from "react";
import { storyFrames } from "./data/story";

import Navbar from "./components/Navbar";
import FloatingElements from "./components/FloatingElements";
import MusicToggle from "./components/MusicToggle";
import LandingScreen from "./components/LandingScreen";
import Frame from "./components/Frame";
import Question from "./components/Question";
import FinalScreen from "./components/FinalScreen";

// Screen IDs
const SCREENS = {
  LANDING: "landing",
  STORY: "story",
  QUESTION: "question",
  FINAL: "final",
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.LANDING);
  const [frameIndex, setFrameIndex] = useState(0);

  function goToStory() {
    setFrameIndex(0);
    setScreen(SCREENS.STORY);
  }

  function nextFrame() {
    setFrameIndex((i) => Math.min(i + 1, storyFrames.length - 1));
  }

  function prevFrame() {
    setFrameIndex((i) => Math.max(i - 1, 0));
  }

  function goToQuestion() {
    setScreen(SCREENS.QUESTION);
  }

  function goToFinal() {
    setScreen(SCREENS.FINAL);
  }

  function restart() {
    setFrameIndex(0);
    setScreen(SCREENS.LANDING);
  }

  return (
    <div className="page-bg relative">
      {/* Always-visible elements */}
      <FloatingElements />
      <Navbar />
      <MusicToggle />

      {/* Screens */}
      {screen === SCREENS.LANDING && (
        <LandingScreen onNext={goToStory} />
      )}

      {screen === SCREENS.STORY && (
        <Frame
          index={frameIndex}
          onNext={nextFrame}
          onPrev={prevFrame}
          onFinish={goToQuestion}
        />
      )}

      {screen === SCREENS.QUESTION && (
        <Question onYes={goToFinal} />
      )}

      {screen === SCREENS.FINAL && (
        <FinalScreen onReplay={restart} />
      )}
    </div>
  );
}
