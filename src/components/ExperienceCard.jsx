export default function ExperienceCard({ children, onClick }) {
  return <li onClick={onClick}>{children}</li>;
}
