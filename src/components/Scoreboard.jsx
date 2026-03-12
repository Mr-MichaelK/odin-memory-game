export default function Scoreboard({ currentScore, totalScore }) {
  const containerStyle = {
    textAlign: "center",
    padding: "20px 0",
    fontFamily: "sans-serif",
  };

  const scoreStyle = {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#444",
    letterSpacing: "1px",
  };

  return (
    <div style={containerStyle}>
      <p style={scoreStyle}>
        SCORE: <span style={{ color: "#6366f1" }}>{currentScore}</span> /{" "}
        {totalScore}
      </p>
    </div>
  );
}
