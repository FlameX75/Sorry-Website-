import { GIFS } from "../data/story";

export default function LandingScreen({ onNext }) {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-24 relative z-10">
      <div className="glass-card card-enter max-w-sm w-full p-8 text-center">
        {/* Big bouncy emoji */}
        <div className="bounce-in text-6xl mb-4">🥺</div>

        <h1
          style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          className="text-3xl text-pink-600 mb-3"
        >
          Hey, "enter name"
        </h1>

        {/* Kawaii GIF */}
        <div className="gif-avatar mb-5">
          <img
            src={GIFS.landing}
            alt="sad kawaii character"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.innerHTML =
                '<span style="font-size:4rem">🥺</span>';
            }}
          />
        </div>

        <p className="text-rose-700 text-base leading-relaxed mb-2">
          I know you're upset with me.
          <br />
          And you have every right to be.
        </p>
        <p className="text-pink-400 text-sm mb-6">
          Please hear me out? 🙏
        </p>

        <button className="btn-pink w-full justify-center" onClick={onNext}>
          Okay, I'm listening... 👂
        </button>
      </div>
    </div>
  );
}
