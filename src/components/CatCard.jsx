export default function CatCard({ card, onClick }) {
  const cardStyle = {
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  };

  const imageStyle = {
    width: "100%",
    aspectRatio: "1 / 1",
    objectFit: "cover",
    borderRadius: "8px",
    backgroundColor: "#f0f0f0",
    display: "block",
  };

  const textStyle = {
    marginTop: "8px",
    fontSize: "0.9rem",
    fontWeight: "500",
    color: "#333",
    fontFamily: "sans-serif",
  };

  return (
    <div onClick={onClick} style={cardStyle}>
      <img src={card.src} alt={card.catName} style={imageStyle} />
      <p style={textStyle}>{card.catName}</p>
    </div>
  );
}
