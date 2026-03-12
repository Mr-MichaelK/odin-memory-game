export default function Scoreboard({ currentScore, totalScore }) {
  return (
    <p>
      Score: {currentScore} / {totalScore}
    </p>
  );
}
