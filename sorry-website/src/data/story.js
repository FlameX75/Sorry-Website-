import blushgif from "../assets/blush.gif";
import crygif from "../assets/cry.gif";
import handsgif from "../assets/hands.gif";
import kakashi1gif from "../assets/kakashi-convince-cry.gif";
import kakashi2gif from "../assets/kakashi-cry.gif";
import kakashi3gif from "../assets/kakashi-dancing.gif";
import landinggif from "../assets/kakashi-hi.gif";
import kakashi4gif from "../assets/ok-kakashi.gif";
import panicgif from "../assets/panic.gif";
import sorrygif from "../assets/sorry.gif";
export const storyFrames = [
  {
    id: 1,
    emoji: "📞",
    gifUrl: sorrygif,
    gifFallback: "📞",
    title: "enter text here",
    message:
      "enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here.",
  },
  {
    id: 2,
    emoji: "😬",
    gifUrl: panicgif,
    gifFallback: "😬",
    title: "enter text here",
    message:
      "enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here.",
  },
  {
    id: 3,
    emoji: "💭",
    gifUrl: blushgif,
    gifFallback: "💭",
    title: "enter text here",
    message:
      "enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here.",
  },
  {
    id: 4,
    emoji: "🥺",
    gifUrl: kakashi2gif,
    gifFallback: "🥺",
    title: "enter text here",
    message:
      "enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here.",
  },
  {
    id: 5,
    emoji: "🌸",
    gifUrl: handsgif,
    gifFallback: "🌸",
    title: "enter text here",
    message:
      "enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here enter text here.",
  },
];

// GIFs used on special screens
export const GIFS = {
  landing:
    landinggif,
  question:
    kakashi1gif,
  final:
    kakashi3gif,
};

// Floating background emojis
export const FLOAT_EMOJIS = ["💕", "🌸", "✨", "💗", "🫧", "🌺", "💞", "⭐", "🌷", "🎀"];

// Confetti colors
export const CONFETTI_COLORS = [
  "#ff80b5", "#ffb347", "#a0e4ff", "#c9ff80", "#ffddff",
  "#ff6b9d", "#ffd700", "#b8f0a0", "#c9b8ff", "#ffadad",
];

// Runaway "No" button messages
export const NO_MESSAGES = [
  "Are you sure? 🥺",
  "Hmm... really? 👉👈",
  "Come on... 😢",
  "Last chance... 🌸",
];
