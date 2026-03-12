export default function GameAnnouncer({
  title,
  subtitle,
  isOpen,
  onPlayAgain,
}) {
  if (!isOpen) return null;

  return (
    <dialog open>
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <button onClick={onPlayAgain}>Play Again</button>
    </dialog>
  );
}
