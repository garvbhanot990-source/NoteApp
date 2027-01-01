import { Link } from "@tanstack/react-router";

function NotFound() {
  return (
    <main className="notfound">
      <p className="notfound-code">404</p>
      <h1>Page not found</h1>
      <p className="notfound-text">
        The page you are looking for does not exist or was moved.
      </p>
      <div className="notfound-links">
        <Link to="/" className="note-btn">
          Go Home
        </Link>
        <Link to="/dashboard" className="note-btn note-btn-save">
          Go to Dashboard
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
