import { Link } from "react-router-dom";
import "./Navbar.css";
import { UserIcon, HomeIcon } from "../icons/Icons";

export default function Navbar({ toggleSidebar }) {

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="hamburger" onClick={toggleSidebar} aria-label="Toggle sidebar">
            <span />
            <span />
            <span />
          </button>
          <Link to="/" className="nav-home"><HomeIcon /> <span>Home</span></Link>
        </div>

        <div>
          <Link to="/profile" className="nav-profile"><UserIcon /></Link>
        </div>
      </div>
    </nav>
  );
}
