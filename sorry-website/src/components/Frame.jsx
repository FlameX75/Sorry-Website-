import { storyFrames } from "../data/story";

function StoryDots({ current, total }) {
  return (
    <div className="flex gap-2 justify-center mb-5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`story-dot${i === current ? " active" : ""}`}
        />
      ))}
    </div>
  );
}

export default function Frame({ index, onNext, onPrev, onFinish }) {
  const frame = storyFrames[index];
  const isLast = index === storyFrames.length - 1;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-28 relative z-10">
      <StoryDots current={index} total={storyFrames.length} />

      <div className="story-grid">
        {/* Image / GIF side */}
        <div
          className="glass-card card-enter flex items-center justify-center"
          style={{ padding: "1.8rem", minHeight: "200px" }}
        >
          <img
            src={frame.gifUrl}
            alt={frame.title}
            className="rounded-2xl w-full object-cover"
            style={{ maxHeight: "220px" }}
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.innerHTML = `<span style="font-size:5rem">${frame.gifFallback}</span>`;
            }}
          />
        </div>

        {/* Text side */}
        <div className="glass-card card-enter-delay p-7 flex flex-col justify-center">
          <h2
            style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
            className="text-xl text-pink-600 mb-3"
          >
            {frame.title}
          </h2>
          <p className="text-rose-700 leading-relaxed text-[0.95rem]">
            {frame.message}
          </p>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3 mt-6 flex-wrap justify-center">
        {index > 0 && (
          <button className="btn-outline" onClick={onPrev}>
            ← Back
          </button>
        )}
        {isLast ? (
          <button className="btn-pink" onClick={onFinish}>
            I want to say sorry 🙏
          </button>
        ) : (
          <button className="btn-pink" onClick={onNext}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
