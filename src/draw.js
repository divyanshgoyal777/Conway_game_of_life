const r = require("raylib");

const drawGrid = (grid) => {
  for (let row = 0; row < grid.rows; row++) {
    for (let col = 0; col < grid.cols; col++) {
      const x = grid.x + col * grid.cellWidth;
      const y = grid.y + row * grid.cellHeight;
      r.DrawRectangleLines(x, y, grid.cellWidth, grid.cellHeight, r.BLACK);
    }
  }
};

const drawMarks = (grid) => {
  for (let row = 0; row < grid.rows; row++) {
    for (let col = 0; col < grid.cols; col++) {
      const x = grid.x + col * grid.cellWidth;
      const y = grid.y + row * grid.cellHeight;
      if (grid.matrix[row][col])
        r.DrawRectangle(x, y, grid.cellWidth, grid.cellHeight, r.BLACK);
    }
  }
};

const drawInfo = (generation, status) => {
  r.DrawText(`Generation: ${generation}`, 10, 10, 20, r.RED);
  r.DrawText(status ? "Running" : "Paused", 10, 35, 20, r.RED);
  r.DrawText("SPACE: Pause/Resume", 10, 60, 16, r.BLUE);
  r.DrawText("R: Reset", 10, 80, 16, r.BLUE);
};

module.exports = { drawGrid, drawMarks, drawInfo };
