function Scoreboard({ runs, wickets, overs, ballsRemaining, style }) {
  return (
    <div className="scoreboard">
      <div>Runs: {runs}</div>
      <div>Wickets: {wickets}</div>
      <div>Overs: {overs}</div>
      <div>Balls left: {ballsRemaining}</div>
      <div>Style: {style}</div>
    </div>
  );
}

export default Scoreboard;
