import GameController from "./components/GameController";

function App() {
  const appStyle = {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    color: "#1a1a1a",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
  };

  const headerStyle = {
    textAlign: "center",
    marginBottom: "8px",
    fontSize: "2.5rem",
    fontWeight: "800",
    letterSpacing: "-0.025em",
  };

  const descriptionStyle = {
    textAlign: "center",
    color: "#666",
    fontSize: "1.1rem",
    maxWidth: "600px",
    margin: "0 auto 32px",
    lineHeight: "1.5",
  };

  return (
    <div style={appStyle}>
      <h1 style={headerStyle}>Catch The Silly Cats!</h1>
      <p style={descriptionStyle}>
        Find all the silly cats. You get points for selecting a cat, but click
        the same one twice and it's game over!
      </p>
      <GameController />
    </div>
  );
}

export default App;
