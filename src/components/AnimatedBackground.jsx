import { useState } from "react";

const symbols = [
  "</>",
  "{ }",
  "Python",
  "React",
  "AI",
  "SQL",
  "JavaScript",
  "01",
  "=>",
  "const",
  "async",
  "Git",
  "<UX />",
  "npm",
  "API",
  "return",
];

const colors = [
  "#60a5fa",
  "#22d3ee",
  "#a78bfa",
  "#818cf8",
  "#93c5fd",
];

const paths = [
  [-15, 10, 115, 65, 18],
  [115, 15, -15, 75, 162],
  [10, -15, 85, 115, 45],
  [90, 115, 15, -15, -135],
  [-15, 80, 115, 25, -18],
  [115, 90, -15, 20, -162],
  [45, -15, 45, 115, 90],
  [70, 115, 70, -15, -90],
];

function randomValue(index, seed) {
  const value =
    Math.sin(index * 127.1 + seed * 311.7) * 43758.5453;

  return value - Math.floor(value);
}

const stars = Array.from({ length: 60 }, (_, index) => ({
  id: index,
  x: randomValue(index, 1) * 100,
  y: randomValue(index, 2) * 100,
  size: 1 + randomValue(index, 3) * 2,
  duration: 3 + randomValue(index, 4) * 6,
  delay: -randomValue(index, 5) * 10,
  color: colors[index % colors.length],
}));

const travellers = symbols.map((symbol, index) => ({
  id: index,
  symbol,
  path: paths[index % paths.length],
  color: colors[index % colors.length],
  duration: 18 + randomValue(index, 6) * 32,
  delay: -randomValue(index, 7) * 50,
  size: 12 + randomValue(index, 8) * 12,
  opacity: 0.25 + randomValue(index, 9) * 0.25,
  restX: randomValue(index, 14) * 100,
  restY: randomValue(index, 15) * 100,
}));

const shootingStars = Array.from(
  { length: 8 },
  (_, index) => ({
    id: index,
    path: paths[index % paths.length],
    color: colors[index % colors.length],
    duration: 5 + randomValue(index, 10) * 7,
    delay: -randomValue(index, 11) * 12,
    length: 70 + randomValue(index, 12) * 110,
  })
);

function AnimatedBackground() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div
        className={`developer-background galaxy-background ${
          paused ? "is-paused" : ""
        }`}
        aria-hidden="true"
      >
        {/* Galaxy Nebula */}

        <div className="galaxy-nebula nebula-blue" />

        <div className="galaxy-nebula nebula-purple" />

        <div className="galaxy-nebula nebula-cyan" />

        <div className="galaxy-nebula nebula-indigo" />

        {/* Distant Stars */}

        <div className="galaxy-starfield">

          {stars.map((star) => (
            <span
              key={star.id}
              className="galaxy-star"
              style={{
                "--star-x": `${star.x}%`,
                "--star-y": `${star.y}%`,
                "--star-size": `${star.size}px`,
                "--star-duration": `${star.duration}s`,
                "--star-delay": `${star.delay}s`,
                "--star-color": star.color,
              }}
            />
          ))}

        </div>

        {/* Floating Programming Elements */}

        <div className="galaxy-travellers">

          {travellers.map((item) => (

            <div
              key={item.id}
              className="galaxy-traveller"
              style={{
                "--from-x": `${item.path[0]}vw`,
                "--from-y": `${item.path[1]}vh`,
                "--to-x": `${item.path[2]}vw`,
                "--to-y": `${item.path[3]}vh`,
                "--travel-duration": `${item.duration}s`,
                "--travel-delay": `${item.delay}s`,
                "--symbol-color": item.color,
                "--symbol-size": `${item.size}px`,
                "--symbol-opacity": item.opacity,
                "--rest-x": `${item.restX}vw`,
                "--rest-y": `${item.restY}vh`,
              }}
            >

              <span className="galaxy-symbol-star" />

              <span className="galaxy-symbol">
                {item.symbol}
              </span>

            </div>

          ))}

        </div>

        {/* Fast Shooting Stars */}

        <div className="galaxy-shooting-layer">

          {shootingStars.map((star) => (

            <div
              key={star.id}
              className="galaxy-shooting-star"
              style={{
                "--from-x": `${star.path[0]}vw`,
                "--from-y": `${star.path[1]}vh`,
                "--to-x": `${star.path[2]}vw`,
                "--to-y": `${star.path[3]}vh`,
                "--trail-angle": `${star.path[4]}deg`,
                "--shoot-duration": `${star.duration}s`,
                "--shoot-delay": `${star.delay}s`,
                "--trail-length": `${star.length}px`,
                "--star-color": star.color,
              }}
            >

              <span className="galaxy-trail" />

              <span className="galaxy-shooting-head" />

            </div>

          ))}

        </div>

      </div>

      {/* Animation Control */}

      <button
        type="button"
        className="background-animation-control"
        onClick={() => setPaused((previous) => !previous)}
        aria-label={
          paused
            ? "Resume background animation"
            : "Pause background animation"
        }
      >

        <span aria-hidden="true">
          {paused ? "▶" : "Ⅱ"}
        </span>

        <span>
          {paused ? "Resume FX" : "Pause FX"}
        </span>

      </button>

    </>
  );
}

export default AnimatedBackground;