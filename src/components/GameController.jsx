import { useState, useEffect } from "react";
import Scoreboard from "./Scoreboard";
import CardGrid from "./CardGrid";
import GameAnnouncer from "./GameAnnouncer";

export default function GameController() {
  const MAX_SCORE = 30;
  const [score, setScore] = useState(0);
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clickedCatIds, setClickedCatIds] = useState(new Set());

  const [announcement, setAnnouncement] = useState({
    isOpen: false,
    title: "",
    subtitle: "",
  });

  const SILLY_NAMES = [
    "Galaxy Destroyer",
    "King of Oranges",
    "Gandalf the Monosome",
    "Sir Meows-a-Lot",
    "Lord of the Lasagna",
    "Keyboard Warrior",
    "Captain Whiskers",
    "The Honorable Potato",
    "CEO of Naps",
    "Bread Loaf Supreme",
    "Void Dweller",
    "Shrimp Scampi",
    "Professor Paws",
    "The Great Catsby",
    "Yarn Terrorist",
    "Thief of Hearts",
    "Midnight Snack",
    "Soggy Waffle",
    "Lieutenant Lint",
    "Count Fluffington",
    "Taco Cat",
    "The Butter Bandit",
    "Pickle Rick-cat",
    "Sashimi Slice",
    "General Toe-Beans",
    "Miso Soup",
    "Wobbly Sausage",
    "Doctor Purr-fect",
    "Empress of Zoomies",
    "Crouton",
  ];

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const randomOffset = Math.floor(Math.random() * 100);
        const url = `https://cataas.com/api/cats?limit=30&skip=${randomOffset}`;

        const response = await fetch(url);
        const data = await response.json();

        const formattedCats = data.map((cat, index) => ({
          src: `https://cataas.com/cat/${cat.id}`,
          catName: SILLY_NAMES[index] || `Agent ${index}`,
          id: cat.id,
        }));

        setCats(formattedCats);
      } catch (error) {
        console.error("The feline retrieval system failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const handlePlayAgain = () => {
    setScore(0);
    setClickedCatIds(new Set());
    setAnnouncement({ ...announcement, isOpen: false });
    setCats(shuffleArray(cats));
  };

  const handleCardClick = (id) => {
    if (announcement.isOpen) return;

    if (clickedCatIds.has(id)) {
      setAnnouncement({
        isOpen: true,
        title: "Game Over!",
        subtitle: `You already clicked that cat. Final Score: ${score}`,
      });
    } else {
      const newClickedSet = new Set(clickedCatIds).add(id);
      const newScore = score + 1;

      if (newScore === MAX_SCORE) {
        setAnnouncement({
          isOpen: true,
          title: "Incredible!",
          subtitle: "You found all 30 cats. You won!",
        });
      } else {
        setScore(newScore);
        setClickedCatIds(newClickedSet);
        setCats(shuffleArray(cats));
      }
    }
  };

  return (
    <div>
      <Scoreboard currentScore={score} totalScore={MAX_SCORE} />
      {loading ? (
        <p>Loading the feline fleet...</p>
      ) : (
        <>
          <CardGrid cards={cats} onCardClick={handleCardClick} />
          <GameAnnouncer
            title={announcement.title}
            subtitle={announcement.subtitle}
            isOpen={announcement.isOpen}
            onPlayAgain={handlePlayAgain}
          />
        </>
      )}
    </div>
  );
}
