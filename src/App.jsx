import { useState } from "react";
import PersonalDetailsForm from "./components/PersonalDetailsForm";
import EducationCardHolder from "./components/EducationCardHolder";
import ExperienceCardHolder from "./components/ExperienceCardHolder";
import CVRenderer from "./components/CVRenderer";

function App() {
  const [personalDetails, setPersonalDetails] = useState({
    fullName: "",
    email: "",
    phoneNb: "",
    address: "",
  });
  const [cards, setCards] = useState([]);
  const [experienceCards, setExperienceCards] = useState([]);

  return (
    <>
      <PersonalDetailsForm
        data={personalDetails}
        setData={setPersonalDetails}
      />
      <EducationCardHolder cards={cards} setCards={setCards} />
      <ExperienceCardHolder
        experienceCards={experienceCards}
        setExperienceCards={setExperienceCards}
      />
      <hr />
      <CVRenderer
        personalDetails={personalDetails}
        cards={cards}
        experienceCards={experienceCards}
      />
    </>
  );
}

export default App;
