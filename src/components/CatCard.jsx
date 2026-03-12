export default function CatCard({ card, onClick }) {
  return (
    <div onClick={onClick}>
      <img src={card.src} alt={card.catName} />
      <p>{card.catName}</p>
    </div>
  );
}
