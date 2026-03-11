export default function CVRenderer({
  personalDetails,
  cards,
  experienceCards,
}) {
  return (
    <>
      <h1>{personalDetails.fullName}</h1>
      <ul>
        <li>{personalDetails.email}</li>
        <li>{personalDetails.phoneNb}</li>
        <li>{personalDetails.address}</li>
      </ul>
      <hr />
      <h2>Education</h2>
      <div>
        {cards.map((card) => (
          <div>
            <h3>{card.schoolName}</h3>
            <ul>
              <li>{card.degree}</li>
              <li>{card.startDate}</li>
              <li>{card.endDate}</li>
              <li>{card.location}</li>
            </ul>
          </div>
        ))}
      </div>
      <hr />
      <h2>Experience</h2>
      <div>
        {experienceCards.map((card) => (
          <div>
            <h3>{card.companyName}</h3>
            <ul>
              <li>{card.positionTitle}</li>
              <li>{card.startDate}</li>
              <li>{card.endDate}</li>
              <li>{card.location}</li>
              <li>{card.description}</li>
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
