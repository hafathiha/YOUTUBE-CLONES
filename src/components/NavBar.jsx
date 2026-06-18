import { FaYoutube } from "react-icons/fa";

function Navbar({ search, setSearch, darkMode, setDarkMode }) {
  return (
    <nav className="navbar">

      <div className="logo">
        <FaYoutube />
        <span>TubeVerse</span>
      </div>

      <input
        type="text"
        placeholder="🔍 Search videos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

    </nav>
  );
}

export default Navbar;