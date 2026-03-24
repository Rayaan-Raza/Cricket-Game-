function GameOver({ gameOver, runs, wickets, onRestart }) {
  if (!gameOver) return null;

  return (
    <div className="gameover">
      <strong>Game Over</strong>
      <span>
        Final Score: {runs}/{wickets}
      </span>
      <button onClick={onRestart}>Play Again</button>
    </div>
  );
}

export default GameOver;
