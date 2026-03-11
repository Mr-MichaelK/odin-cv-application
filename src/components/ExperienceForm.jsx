import { useState } from "react";

export default function ExperienceForm({ card, onDelete, onCancel, onSave }) {
  const [companyName, setCompanyName] = useState(card?.companyName);
  const [positionTitle, setPositionTitle] = useState(card?.positionTitle);
  const [startDate, setStartDate] = useState(card?.startDate);
  const [endDate, setEndDate] = useState(card?.endDate);
  const [location, setLocation] = useState(card?.location);
  const [description, setDescription] = useState(card?.description);

  function makeCardFromState() {
    return {
      id: card?.id ?? crypto.randomUUID(),
      companyName,
      positionTitle,
      startDate,
      endDate,
      location,
      description,
    };
  }

  return (
    <form>
      <label>
        Company Name
        <input
          type="text"
          name="companyName"
          placeholder="Company of Potato"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
      </label>
      <label>
        Position Title
        <input
          type="text"
          name="positionTitle"
          placeholder="ceo of nothin"
          value={positionTitle}
          onChange={(e) => setPositionTitle(e.target.value)}
        />
      </label>
      <label>
        Start Date
        <input
          type="date"
          name="startDate"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </label>
      <label>
        End Date
        <input
          type="date"
          name="endDate"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </label>
      <label>
        Location
        <input
          type="text"
          name="educationLocation"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </label>
      <label>
        Description
        <input
          type="text"
          name="jobDescription"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <button type="button" onClick={onDelete}>
        Delete
      </button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      <button type="button" onClick={() => onSave(makeCardFromState())}>
        Save
      </button>
    </form>
  );
}
