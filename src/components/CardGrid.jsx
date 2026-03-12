import CatCard from "./CatCard";

export default function CardGrid({ cards, onCardClick }) {
  return (
    <div>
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
