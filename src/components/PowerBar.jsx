function PowerBar({ segments, sliderPos, style }) {
  return (
    <div className="powerbar">
      {segments.map((segment) => (
        <div
          key={`${style}-${segment.label}`}
          className={`segment segment-${segment.label}`}
          style={{ width: `${segment.value * 100}%` }}
        >
          {segment.label}
        </div>
      ))}
      <div className="slider" style={{ left: `${sliderPos * 100}%` }} />
    </div>
  );
}

export default PowerBar;
