
import { useState } from "react";
import { BookOpen, Gamepad2, Trophy } from "lucide-react";
import { games } from "../data/games";
import GameCard from "../components/GameCard";

function Home({ search }) {
  const [category, setCategory] = useState("All Games");

  const categories = [
    "All Games",
    "Number Puzzle",
    "Logic Puzzle",
    "Strategy",
    "Word Puzzle",
  ];

  const filteredGames = games.filter((game) => {
    const matchesCategory =
      category === "All Games" ||
      game.category === category;

    const matchesSearch =
      game.name.toLowerCase().includes(search.toLowerCase()) ||
      game.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="main-container">

      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO PLAYITRIGHT</span>

          <h1>
            Play smarter.
            <br />
            <span>Learn something new.</span>
          </h1>

          <p>
            Discover exciting puzzles, learn how they work
            and challenge yourself with every game.
          </p>

          <a href="#games" className="primary-button">
            Explore Games
          </a>
        </div>

        <div className="hero-art">
          <div className="hero-symbol">🧩</div>
          <span className="floating-symbol symbol-one">♛</span>
          <span className="floating-symbol symbol-two">🔢</span>
          <span className="floating-symbol symbol-three">💣</span>
        </div>
      </section>

      <section className="quick-features">
        <div className="feature-item">
          <BookOpen size={23} />
          <div>
            <h3>Learn</h3>
            <p>Understand the rules</p>
          </div>
        </div>

        <div className="feature-item">
          <Gamepad2 size={23} />
          <div>
            <h3>Play</h3>
            <p>Try interactive games</p>
          </div>
        </div>

        <div className="feature-item">
          <Trophy size={23} />
          <div>
            <h3>Improve</h3>
            <p>Challenge yourself</p>
          </div>
        </div>
      </section>

      <section className="games-section" id="games">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR NEXT CHALLENGE</span>
            <h2>Explore Games</h2>
            <p>Choose a game and start playing.</p>
          </div>

          <span className="game-count">
            {filteredGames.length} GAMES
          </span>
        </div>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`category-button ${
                category === item ? "active" : ""
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="games-grid">
          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))
          ) : (
            <p className="empty-state">
              No games found. Try another search.
            </p>
          )}
        </div>
      </section>

      <section className="learn-section" id="learn">
        <div>
          <span className="eyebrow">NEW TO PUZZLES?</span>
          <h2>Don't just play. Learn how to play.</h2>
          <p>
            Follow simple tutorials, understand the strategies
            and become better at every game.
          </p>
        </div>

        <a href="#games" className="secondary-button">
          Start Learning
        </a>
      </section>

      <footer className="footer" id="daily">
        <h3>PlayItRight.</h3>
        <p>Learn it. Play it. Master it.</p>
        <small>© 2026 PlayItRight. All rights reserved.</small>
      </footer>

    </main>
  );
}

export default Home;
