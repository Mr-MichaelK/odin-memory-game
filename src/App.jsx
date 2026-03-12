import GameController from "./components/GameController";

function App() {
  return (
    <div>
      <h1>Catch The Silly Cats!</h1>
      <p>
        Find all the silly cats. You get points for selecting a cat but not more
        than once.
      </p>
      <GameController />
    </div>
  );
}

export default App;
