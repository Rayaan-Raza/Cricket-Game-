import { useEffect, useMemo, useState } from "react";
import idleImg from "./idle.png";
import shotImg from "./shot.png";
import Scoreboard from "./components/Scoreboard";
import Ground from "./components/Ground";
import PowerBar from "./components/PowerBar";
import Controls from "./components/Controls";
import GameOver from "./components/GameOver";

const TOTAL_BALLS = 12;
const MAX_WICKETS = 2;
const BALL_TRAVEL_MS = 900;
const SHOT_MS = 350;

const probabilityMap = {
  aggressive: [
    { label: "W", value: 0.4 },
    { label: "0", value: 0.1 },
    { label: "1", value: 0.1 },
    { label: "2", value: 0.1 },
    { label: "3", value: 0.05 },
    { label: "4", value: 0.1 },
    { label: "6", value: 0.15 },
  ],
  defensive: [
    { label: "W", value: 0.1 },
    { label: "0", value: 0.2 },
    { label: "1", value: 0.25 },
    { label: "2", value: 0.2 },
    { label: "3", value: 0.05 },
    { label: "4", value: 0.15 },
    { label: "6", value: 0.05 },
  ],
};

function getOutcome(style, sliderPos) {
  const segments = probabilityMap[style];
  let cumulative = 0;

  for (const segment of segments) {
    cumulative += segment.value;
    if (sliderPos <= cumulative) return segment.label;
  }

  return segments[segments.length - 1].label;
}

function getOversDisplay(ballCount) {
  const overs = Math.floor(ballCount / 6);
  const balls = ballCount % 6;
  return `${overs}.${balls}`;
}

function App() {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [ballCount, setBallCount] = useState(0);
  const [style, setStyle] = useState("aggressive");
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("Choose style and play.");

  const [sliderPos, setSliderPos] = useState(0);
  const [sliderDirection, setSliderDirection] = useState(1);

  const [ballAnimating, setBallAnimating] = useState(false);
  const [shotAnimating, setShotAnimating] = useState(false);

  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setSliderPos((prev) => {
        let next = prev + 0.012 * sliderDirection;
        if (next >= 1) {
          setSliderDirection(-1);
          next = 1;
        } else if (next <= 0) {
          setSliderDirection(1);
          next = 0;
        }
        return next;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [sliderDirection, gameOver]);

  useEffect(() => {
    if (ballCount >= TOTAL_BALLS || wickets >= MAX_WICKETS) {
      setGameOver(true);
      setMessage("Game over!");
    }
  }, [ballCount, wickets]);

  const segments = useMemo(() => probabilityMap[style], [style]);

  function handlePlayShot() {
    if (gameOver || ballAnimating) return;

    const lockedSlider = sliderPos;
    setBallAnimating(true);
    setMessage("Ball is coming...");

    setTimeout(() => {
      setBallAnimating(false);
      setShotAnimating(true);

      const result = getOutcome(style, lockedSlider);

      if (result === "W") {
        setWickets((prev) => prev + 1);
        setMessage("Wicket!");
      } else {
        setRuns((prev) => prev + Number(result));
        setMessage(`${result} run${result === "1" ? "" : "s"}!`);
      }

      setBallCount((prev) => prev + 1);

      setTimeout(() => setShotAnimating(false), SHOT_MS);
    }, BALL_TRAVEL_MS);
  }

  function restartGame() {
    setRuns(0);
    setWickets(0);
    setBallCount(0);
    setStyle("aggressive");
    setGameOver(false);
    setMessage("Choose style and play.");
    setSliderPos(0);
    setSliderDirection(1);
    setBallAnimating(false);
    setShotAnimating(false);
  }

  return (
    <div className="app">
      <h1>Cricket Batting Challenge</h1>

      <Scoreboard
        runs={runs}
        wickets={wickets}
        overs={getOversDisplay(ballCount)}
        ballsRemaining={TOTAL_BALLS - ballCount}
        style={style}
        message={message}
      />

      <Ground
        ballAnimating={ballAnimating}
        shotAnimating={shotAnimating}
        idleImg={idleImg}
        shotImg={shotImg}
      />

      <PowerBar segments={segments} sliderPos={sliderPos} style={style} />

      <Controls
        style={style}
        gameOver={gameOver}
        ballAnimating={ballAnimating}
        onSetStyle={setStyle}
        onPlayShot={handlePlayShot}
        onRestart={restartGame}
      />

      <p className="message">{message}</p>

      <GameOver
        gameOver={gameOver}
        runs={runs}
        wickets={wickets}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
