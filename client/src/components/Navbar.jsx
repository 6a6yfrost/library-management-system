import { Link, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { count, clearList } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    // Optional: clear reading list on logout so next guest starts fresh.
    // If you want the guest list to survive logout, delete this line.
    clearList();
    navigate("/login", { replace: true });
    // Force re-render so Navbar shows "Login" instead of logout
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <Link to="/">📚 Library</Link>
      <Link to="/space-booking">Book a Space</Link>
      <Link to="/manage-catalog">Manage Catalog</Link>
      <Link to="/reading-list">
        Reading List <span className="badge">{count}</span>
      </Link>
      <span className="spacer" />
      {token ? (
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}