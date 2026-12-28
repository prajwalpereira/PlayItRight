
import { Search, Menu } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function Navbar({ theme, toggleTheme, search, setSearch }) {
  return (
    <header className="navbar">
      <div className="nav-container">

        <a href="/" className="logo">
          PlayIt<span>Right</span>
          <small>LEARN • PLAY • MASTER</small>
        </a>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="#games">Games</a>
          <a href="#learn">Learn</a>
          <a href="#daily">Daily Challenge</a>
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search games..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <ThemeToggle
            theme={theme}
            toggleTheme={toggleTheme}
          />

          <button className="mobile-menu" aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
