import React from "react";
import { shuffle } from "../utils/helpers";

export default function CharacterGrid({
  items,
  setItems,
  score,
  setScore,
  best,
  setBest,
  setShowModal,
  setLossModal,
}) {
  const handleCardClick = (e) => {
    const card = e.currentTarget;

    if (!card.classList.contains("clicked")) {
      card.classList.add("clicked");
      setItems(shuffle(items));
      setScore((prev) => prev + 1);

      const clickedCount = document.querySelectorAll(".card.clicked").length;
      if (clickedCount === items.length) {
        document
          .querySelectorAll(".card")
          .forEach((card) => card.classList.remove("clicked"));
        setBest(items.length);
        setScore(0);
        setShowModal(true);
      }
    } else {
      if (score > best) setBest(score);
      setScore(0);
      document
        .querySelectorAll(".card")
        .forEach((card) => card.classList.remove("clicked"));
      setLossModal(true);
    }
  };

  return (
    <div className="container">
      {items.map(({ name, img }) => (
        <div className="card" key={name} onClick={handleCardClick}>
          <img src={img} alt={name} referrerPolicy="no-referrer" />
          <p>{name}</p>
        </div>
      ))}
    </div>
  );
}
