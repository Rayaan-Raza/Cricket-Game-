function Ground({ ballAnimating, shotAnimating, idleImg, shotImg }) {
  return (
    <div className="ground">
      <div className="pitch" />
      <div className="bowler">Bowler</div>

      <img
        className={`batsman ${shotAnimating ? "shot" : ""}`}
        src={shotAnimating ? shotImg : idleImg}
        alt="batsman"
      />

      <div className={`ball ${ballAnimating ? "bowl" : ""}`} />
    </div>
  );
}

export default Ground;
