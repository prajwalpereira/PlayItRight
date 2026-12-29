
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

import { games } from "../data/games";
import { learningContent } from "../data/learningContent";

function LearnPage() {
  const { gameId } = useParams();

  const game = games.find((item) => item.slug === gameId);
  const content = learningContent[gameId];

  if (!game || !content) {
    return (
      <main className="main-container">
        <h1>Learning guide not available</h1>
        <Link to="/">Return Home</Link>
      </main>
    );
  }

  return (
    <main className="main-container learn-page">

      <Link to={`/games/${gameId}`} className="back-link">
        <ArrowLeft size={18} />
        Back to {game.name}
      </Link>

      <header className="learn-header">
        <span className="eyebrow">LEARNING CENTER</span>
        <h1>{content.title}</h1>
        <p>{content.subtitle}</p>
      </header>

      <section className="learning-section">
        <div className="learning-section-title">
          <BookOpen size={23} />
          <h2>Introduction</h2>
        </div>

        <p>{content.introduction}</p>
      </section>

      <section className="learning-section">
        <div className="learning-section-title">
          <CheckCircle2 size={23} />
          <h2>Understand the Rules</h2>
        </div>

        <div className="learning-cards">
          {content.rules.map((rule, index) => (
            <article className="learning-card" key={rule.title}>
              <span className="learning-number">
                {index + 1}
              </span>
              <h3>{rule.title}</h3>
              <p>{rule.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="learning-section">
        <div className="learning-section-title">
          <Lightbulb size={23} />
          <h2>How to Play</h2>
        </div>

        <div className="learning-steps">
          {content.steps.map((step, index) => (
            <article className="learning-step" key={step.title}>
              <span className="step-number">
                {index + 1}
              </span>

              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="learning-footer">
        <h2>Ready to test your knowledge?</h2>
        <p>Move on to Sudoku practice and put these rules to use.</p>

        <Link
          to={`/games/${gameId}/practice`}
          className="primary-button"
        >
          Start Practicing
        </Link>
      </section>

    </main>
  );
}

export default LearnPage;
