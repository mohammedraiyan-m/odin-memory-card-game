import { useState, useEffect } from "react";
import CharacterGrid from "./components/CharacterGrid";
import eran from "./assets/klipartz.png";
import Modal from "./components/Modal";
import LoadingScreen from "./components/LoadingScreen";
import "./App.css";

const TOTAL_CHARACTERS = 201;
const CHARACTERS_TO_FETCH = 10;
const BLACKLISTED_IDS = new Set([117, 116, 148, 115, 7]);

export default function App() {
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [dataIsLoaded, setDataIsLoaded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [lossModal, setLossModal] = useState(false);

  useEffect(() => {
    async function fetchCharacters() {
      const usedIds = new Set();
      const requests = [];

      while (usedIds.size < CHARACTERS_TO_FETCH) {
        const id = Math.floor(Math.random() * TOTAL_CHARACTERS) + 1;

        if (!usedIds.has(id) && !BLACKLISTED_IDS.has(id)) {
          usedIds.add(id);
          requests.push(
            fetch(`https://api.attackontitanapi.com/characters/${id}`)
              .then((res) => res.json())
              .catch((err) => {
                console.error(`Failed to fetch character ${id}`, err);
                return null;
              })
          );
        }
      }

      const results = await Promise.all(requests);
      const validResults = results.filter(Boolean);
      setItems(validResults);

      setTimeout(() => setDataIsLoaded(true), 1500);
    }

    fetchCharacters();
  }, []);

  if (!dataIsLoaded) return <LoadingScreen />;

  return (
    <>
      <header className="header">
        <img src={eran} alt="AOT Logo" className="aotLogo" />
        <h1>ACHIEVING FREEDOM AND ENDING THE CYCLE OF HATRED</h1>
        <div className="scoreboard">
          <p>
            Best Score: <span>{best}</span>
          </p>
          <p>
            Current Score: <span>{score}</span>
          </p>
        </div>
      </header>

      <CharacterGrid
        items={items}
        setItems={setItems}
        score={score}
        setScore={setScore}
        best={best}
        setBest={setBest}
        setShowModal={setShowModal}
        setLossModal={setLossModal}
      />

      {showModal && (
        <Modal
          title="HUMANITY PREVAILS!"
          message="For the fallen, we stand."
          onClose={() => setShowModal(false)}
        />
      )}

      {lossModal && (
        <Modal
          title="Humanity Falls..."
          message="But the fight is not over."
          onClose={() => setLossModal(false)}
        />
      )}
    </>
  );
}
