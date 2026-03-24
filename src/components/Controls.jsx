function Controls({
  style,
  gameOver,
  ballAnimating,
  onSetStyle,
  onPlayShot,
  onRestart,
}) {
  return (
    <div className="controls">
      <button
        className={style === "aggressive" ? "active" : ""}
        onClick={() => onSetStyle("aggressive")}
        disabled={gameOver || ballAnimating}
      >
        Aggressive
      </button>
      <button
        className={style === "defensive" ? "active" : ""}
        onClick={() => onSetStyle("defensive")}
        disabled={gameOver || ballAnimating}
      >
        Defensive
      </button>
      <button onClick={onPlayShot} disabled={gameOver || ballAnimating}>
        Play Shot
      </button>
      <button onClick={onRestart}>Restart</button>
    </div>
  );
}

export default Controls;
