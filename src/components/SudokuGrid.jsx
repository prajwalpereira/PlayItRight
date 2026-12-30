
import { useState } from "react";

const initialGrid = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

function copyGrid(grid) {
  return grid.map((row) => [...row]);
}

function SudokuGrid() {
  const [grid, setGrid] = useState(() => copyGrid(initialGrid));
  const [selectedCell, setSelectedCell] = useState(null);
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("");

  const isValidMove = (row, col, number) => {
    for (let i = 0; i < 9; i++) {
      if (i !== col && grid[row][i] === number) return false;
      if (i !== row && grid[i][col] === number) return false;
    }

    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;

    for (let r = boxRow; r < boxRow + 3; r++) {
      for (let c = boxCol; c < boxCol + 3; c++) {
        if (
          (r !== row || c !== col) &&
          grid[r][c] === number
        ) {
          return false;
        }
      }
    }

    return true;
  };

  const saveMove = (updatedGrid) => {
    setHistory((previous) => [
      ...previous,
      copyGrid(grid),
    ]);
    setGrid(updatedGrid);
  };

  const handleNumberInput = (number) => {
    if (!selectedCell) {
      setMessage("Select an empty cell first.");
      return;
    }

    const { row, col } = selectedCell;

    if (!isValidMove(row, col, number)) {
      setMessage("Invalid move! Check the row, column and box.");
      return;
    }

    const updatedGrid = copyGrid(grid);
    updatedGrid[row][col] = number;

    saveMove(updatedGrid);
    setMessage("Good move! Valid placement.");
  };

  const handleErase = () => {
    if (!selectedCell) {
      setMessage("Select a cell first.");
      return;
    }

    const { row, col } = selectedCell;

    if (initialGrid[row][col] !== 0 || grid[row][col] === 0) {
      setMessage("There is no editable number to erase.");
      return;
    }

    const updatedGrid = copyGrid(grid);
    updatedGrid[row][col] = 0;

    saveMove(updatedGrid);
    setMessage("Number erased.");
  };

  const handleUndo = () => {
    if (history.length === 0) {
      setMessage("Nothing to undo.");
      return;
    }

    setGrid(copyGrid(history[history.length - 1]));
    setHistory((previous) => previous.slice(0, -1));
    setMessage("Previous move restored.");
  };

  const isRelatedCell = (row, col) => {
    if (!selectedCell) return false;

    const { row: selectedRow, col: selectedCol } = selectedCell;

    const sameBox =
      Math.floor(row / 3) === Math.floor(selectedRow / 3) &&
      Math.floor(col / 3) === Math.floor(selectedCol / 3);

    return (
      row === selectedRow ||
      col === selectedCol ||
      sameBox
    );
  };

  const selectedNumber = selectedCell
    ? grid[selectedCell.row][selectedCell.col]
    : 0;

  return (
    <div className="sudoku-container">
      <div className="sudoku-grid">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const isSelected =
              selectedCell?.row === rowIndex &&
              selectedCell?.col === colIndex;

            const isFixed = initialGrid[rowIndex][colIndex] !== 0;

            const isMatchingNumber =
              selectedNumber !== 0 &&
              cell === selectedNumber &&
              !isSelected;

            return (
              <button
                key={`${rowIndex}-${colIndex}`}
                className={`sudoku-cell
                  ${isFixed ? "fixed-cell" : ""}
                  ${isRelatedCell(rowIndex, colIndex) ? "related-cell" : ""}
                  ${isMatchingNumber ? "matching-cell" : ""}
                  ${isSelected ? "selected-cell" : ""}
                `}
                onClick={() => {
                  if (!isFixed) {
                    setSelectedCell({
                      row: rowIndex,
                      col: colIndex,
                    });
                    setMessage("");
                  }
                }}
                disabled={isFixed}
              >
                {cell !== 0 ? cell : ""}
              </button>
            );
          })
        )}
      </div>

      <div className="number-pad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
          <button
            key={number}
            className="number-button"
            onClick={() => handleNumberInput(number)}
          >
            {number}
          </button>
        ))}
      </div>

      <div className="sudoku-controls">
        <button onClick={handleErase}>Erase</button>
        <button onClick={handleUndo} disabled={history.length === 0}>
          Undo
        </button>
      </div>

      {message && (
        <p className="sudoku-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}

export default SudokuGrid;
