
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

import SudokuGrid from "../components/SudokuGrid";
import { sudokuLessons } from "../data/sudokuLessons";

function SudokuPractice() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const lesson = sudokuLessons[currentStep];

  const progress =
    ((currentStep + 1) / sudokuLessons.length) * 100;

  const handleNext = () => {
    if (currentStep < sudokuLessons.length - 1) {
      setCurrentStep((previous) => previous + 1);
      setShowHint(false);
    }
  };

  return (
    <main className="main-container practice-page">

      <Link to="/games/sudoku/learn" className="back-link">
        <ArrowLeft size={18} />
        Back to Learning
      </Link>

      <header className="practice-header">
        <span className="eyebrow">GUIDED PRACTICE</span>
        <h1>Learn Sudoku by Doing</h1>
        <p>Follow each lesson and build your Sudoku skills.</p>
      </header>

      <div className="practice-progress">
        <div className="progress-info">
          <span>Lesson {currentStep + 1} of {sudokuLessons.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <section className="practice-layout">

        <div className="practice-instructions">
          <span className="lesson-label">
            LESSON {lesson.id}
          </span>

          <h2>{lesson.title}</h2>

          <p>{lesson.instruction}</p>

          <div className="lesson-objective">
            <CheckCircle2 size={20} />
            <span>{lesson.objective}</span>
          </div>

          <button
            className="hint-button"
            onClick={() => setShowHint(!showHint)}
          >
            <Lightbulb size={18} />
            {showHint ? "Hide Hint" : "Show Hint"}
          </button>

          {showHint && (
            <div className="hint-box">
              {lesson.hint}
            </div>
          )}

          <button
            className="primary-button next-lesson-button"
            onClick={handleNext}
            disabled={currentStep === sudokuLessons.length - 1}
          >
            Next Lesson
          </button>
        </div>

        <div className="practice-board">
          <SudokuGrid />
        </div>

      </section>

    </main>
  );
}

export default SudokuPractice;
