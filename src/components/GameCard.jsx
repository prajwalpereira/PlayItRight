
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function GameCard({ game }) {
  return (
    <article className="game-card">
      <div
        className="game-thumbnail"
        style={{ backgroundColor: game.color }}
      >
        <span className="game-icon">{game.icon}</span>
        <span className="game-difficulty">{game.difficulty}</span>
      </div>

      <div className="game-info">
        <div>
          <h3>{game.name}</h3>
          <p>{game.category}</p>
        </div>

        <Link
          to={`/games/${game.slug}`}
          className="card-arrow"
          aria-label={`Explore ${game.name}`}
        >
          <ArrowUpRight size={19} />
        </Link>
      </div>

      <p className="game-description">{game.description}</p>
    </article>
  );
}

export default GameCard;
