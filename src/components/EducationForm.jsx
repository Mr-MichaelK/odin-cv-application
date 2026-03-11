import { useState } from "react";

export default function EducationForm({ card, onDelete, onCancel, onSave }) {
  const [schoolName, setSchoolName] = useState(card?.schoolName);
  const [degree, setDegree] = useState(card?.degree);
  const [startDate, setStartDate] = useState(card?.startDate);
  const [endDate, setEndDate] = useState(card?.endDate);
  const [location, setLocation] = useState(card?.location);

  function makeCardFromState() {
    return {
      id: card?.id ?? crypto.randomUUID(),
      schoolName,
      degree,
      startDate,
      endDate,
      location,
    };
  }

  return (
    <form>
      <label>
        School
        <input
          type="text"
          name="schoolName"
          placeholder="University of Potato"
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
        />
      </label>
      <label>
        Degree
        <input
          type="text"
          name="degree"
          placeholder="BS in bs"
          value={degree}
          onChange={(e) => setDegree(e.target.value)}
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
