import CatCard from "./CatCard";

export default function CardGrid({ cards, onCardClick }) {
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    padding: "16px",
    maxWidth: "800px",
    margin: "0 auto",
  };

  return (
    <div style={gridStyle}>
      {cards.map((card) => (
        <CatCard
          key={card.id}
          card={card}
          onClick={() => onCardClick(card.id)}
        />
      ))}
    </div>
  );
}
