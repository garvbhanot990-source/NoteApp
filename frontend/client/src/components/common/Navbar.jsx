import { Link } from "@tanstack/react-router";
import navigation from "./navigation";
import "../../App.css";

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <ul className="navbar-links">
        {navigation.map((item) => (
          <li key={item.to}>
            <Link
              className="navbar-link"
              activeProps={{ className: "navbar-link navbar-link-active" }}
              to={item.to}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;