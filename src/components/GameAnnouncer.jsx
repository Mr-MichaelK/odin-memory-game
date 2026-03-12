export default function GameAnnouncer({
  title,
  subtitle,
  isOpen,
  onPlayAgain,
}) {
  if (!isOpen) return null;

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    backdropFilter: "blur(2px)",
  };

  const modalStyle = {
    backgroundColor: "#fff",
    padding: "32px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
    maxWidth: "90%",
    width: "320px",
    fontFamily: "sans-serif",
    border: "none",
  };

  const buttonStyle = {
    marginTop: "20px",
    padding: "10px 24px",
    backgroundColor: "#6366f1",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2 style={{ margin: "0 0 10px", color: "#111" }}>{title}</h2>
        <p style={{ margin: "0", color: "#666", lineHeight: "1.5" }}>
          {subtitle}
        </p>
        <button style={buttonStyle} onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
    </div>
  );
}
