import ExperienceCard from "./ExperienceCard";
import ExperienceForm from "./ExperienceForm";
import { useState } from "react";

export default function ExperienceCardHolder({
  experienceCards,
  setExperienceCards,
}) {
  const [activeExperienceCardId, setActiveExperienceCardId] = useState(null);

  function renderExperienceForm(cardId) {
    setActiveExperienceCardId(cardId);
  }

  function onDelete() {
    setExperienceCards(
      experienceCards.filter((card) => card.id !== activeExperienceCardId),
    );
    setActiveExperienceCardId(null);
  }

  function onCancel() {
    setActiveExperienceCardId(null);
  }

  function onSave(newCard) {
    const exists = experienceCards.some((card) => card.id === newCard.id);

    if (exists) {
      setExperienceCards(
        experienceCards.map((card) =>
          card.id === newCard.id ? newCard : card,
        ),
      );
    } else {
      setExperienceCards([...experienceCards, newCard]);
    }

    setActiveExperienceCardId(null);
  }

  if (activeExperienceCardId === null) {
    return (
      <div>
        <h2>Experience</h2>
        <ul>
          {experienceCards.map((card) => (
            <ExperienceCard
              key={card.id}
              onClick={() => renderExperienceForm(card.id)}
            >
              {card.companyName}
            </ExperienceCard>
          ))}
        </ul>
        <button onClick={() => renderExperienceForm(experienceCards.length)}>
          + Experience
        </button>
      </div>
    );
  }

  let currentCard = experienceCards.find(
    (card) => card.id === activeExperienceCardId,
  );

  return (
    <div>
      <h2>Experience</h2>
      <ExperienceForm
        card={currentCard}
        onDelete={onDelete}
        onCancel={onCancel}
        onSave={(newCard) => onSave(newCard)}
      />
    </div>
  );
}
