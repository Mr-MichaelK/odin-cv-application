import EducationCard from "./EducationCard";
import EducationForm from "./EducationForm";
import { useState } from "react";

export default function EducationCardHolder({ cards, setCards }) {
  const [activeCardId, setActiveCardId] = useState(null);

  function renderEducationForm(cardId) {
    setActiveCardId(cardId);
  }

  function onDelete() {
    setCards(cards.filter((card) => card.id !== activeCardId));
    setActiveCardId(null);
  }

  function onCancel() {
    setActiveCardId(null);
  }

  function onSave(newCard) {
    const exists = cards.some((card) => card.id === newCard.id);

    if (exists) {
      setCards(cards.map((card) => (card.id === newCard.id ? newCard : card)));
    } else {
      setCards([...cards, newCard]);
    }

    setActiveCardId(null);
  }

  if (activeCardId === null) {
    return (
      <div>
        <h2>Education</h2>
        <ul>
          {cards.map((card) => (
            <EducationCard
              key={card.id}
              onClick={() => renderEducationForm(card.id)}
            >
              {card.schoolName}
            </EducationCard>
          ))}
        </ul>
        <button onClick={() => renderEducationForm(cards.length)}>
          + Education
        </button>
      </div>
    );
  }

  let currentCard = cards.find((card) => card.id === activeCardId);

  return (
    <div>
      <h2>Education</h2>
      <EducationForm
        card={currentCard}
        onDelete={onDelete}
        onCancel={onCancel}
        onSave={(newCard) => onSave(newCard)}
      />
    </div>
  );
}
