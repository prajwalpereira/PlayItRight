
export const sudokuLessons = [
  {
    id: 1,
    title: "Understanding the Grid",
    instruction:
      "A Sudoku puzzle has 9 rows, 9 columns and nine 3×3 boxes. Select any empty cell to begin exploring.",
    hint:
      "Try selecting an empty cell in the grid.",
    objective: "Select an empty cell.",
    type: "select",
  },
  {
    id: 2,
    title: "Understanding Rows",
    instruction:
      "Each row must contain numbers from 1 to 9 without repeating any number.",
    hint:
      "Look at the numbers already present in the selected cell's row.",
    objective: "Select an empty cell and examine its row.",
    type: "row",
  },
  {
    id: 3,
    title: "Understanding Columns",
    instruction:
      "Each column must contain numbers from 1 to 9 without repeating any number.",
    hint:
      "Check the numbers above and below your selected cell.",
    objective: "Select an empty cell and examine its column.",
    type: "column",
  },
  {
    id: 4,
    title: "Understanding 3×3 Boxes",
    instruction:
      "Each 3×3 box must contain numbers from 1 to 9 without repeating any number.",
    hint:
      "Look at the small 3×3 section surrounding your selected cell.",
    objective: "Select an empty cell and examine its box.",
    type: "box",
  },
];
