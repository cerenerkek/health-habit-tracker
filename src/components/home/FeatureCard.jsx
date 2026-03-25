import { Link } from "react-router-dom";

export default function FeatureCard({ icon, title, link }) {
  return (
    <Link to={link} className="feature-card">
      <div className="feature-icon">{icon}</div>
      <p>{title}</p>
    </Link>
  );
}
