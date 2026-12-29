
export const learningContent = {
  sudoku: {
    title: "Learn Sudoku",
    subtitle: "Master the numbers, one step at a time.",
    introduction:
      "Sudoku is a logic-based number puzzle. Your goal is to fill a 9×9 grid using numbers from 1 to 9.",
    rules: [
      {
        title: "Row Rule",
        description:
          "Every row must contain numbers 1 to 9 without repeating any number.",
      },
      {
        title: "Column Rule",
        description:
          "Every column must contain numbers 1 to 9 without repeating any number.",
      },
      {
        title: "Box Rule",
        description:
          "Each 3×3 box must contain numbers 1 to 9 without repetition.",
      },
    ],
    steps: [
      {
        title: "Look for empty cells",
        description:
          "Find an empty cell in the Sudoku grid that you want to solve.",
      },
      {
        title: "Check its row and column",
        description:
          "Look at the existing numbers in that cell's row and column.",
      },
      {
        title: "Check its 3×3 box",
        description:
          "Make sure your chosen number is not already present in the same box.",
      },
      {
        title: "Place the number",
        description:
          "Enter a number from 1 to 9 that follows all three rules.",
      },
    ],
  },
};
