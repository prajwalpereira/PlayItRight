
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Gamepad2 } from "lucide-react";
import { games } from "../data/games";

function GamePage() {
    const { gameId } = useParams();

    const game = games.find((item) => item.slug === gameId);

    if (!game) {
        return (
            <main className="main-container">
                <h1>Game not found</h1>
                <Link to="/">Return to Home</Link>
            </main>
        );
    }

    return (
        <main className="main-container game-page">
            <Link to="/" className="back-link">
                <ArrowLeft size={18} />
                Back to Games
            </Link>

            <section className="game-page-header">
                <div
                    className="game-page-icon"
                    style={{ backgroundColor: game.color }}
                >
                    {game.icon}
                </div>

                <span className="eyebrow">{game.category}</span>
                <h1>{game.name}</h1>
                <p>{game.description}</p>

            </section>

            <section className="game-options">
                <article className="game-option-card">
                    <BookOpen size={28} />
                    <h2>Learn to Play</h2>
                    <p>
                        Understand the rules, instructions and strategies
                        before starting.
                    </p>
                    <button className="primary-button">
                        <Link
                            to={`/games/${gameId}/learn`}
                            className="primary-button"
                        >
                            Start Learning
                        </Link>
                    </button>
                </article>

                <article className="game-option-card">
                    <Gamepad2 size={28} />
                    <h2>Play Game</h2>
                    <p>
                        Put your knowledge into practice and challenge
                        yourself.
                    </p>
                    <button className="primary-button">
                        Start Playing
                    </button>
                </article>
            </section>
        </main>
    );
}

export default GamePage;
