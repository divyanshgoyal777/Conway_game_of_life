const createNewGrid = (rows, cols) => {
  const newGrid = [];

  for (let row = 0; row < rows; row++) {
    const newRow = [];

    for (let col = 0; col < cols; col++) {
      newRow.push(false);
    }

    newGrid.push(newRow);
  }

  return newGrid;
};

const getGrid = (screen) => {
  const grid = { rows: 50, cols: 80, x: 0, y: 0 };

  grid.cellWidth = Math.ceil(screen.width / grid.cols);
  grid.cellHeight = Math.ceil(screen.height / grid.rows);
  grid.matrix = createNewGrid(grid.rows, grid.cols);

  return grid;
};

const countNeighbours = (row, col, grid) => {
  const minRow = Math.max(0, row - 1);
  const maxRow = Math.min(grid.length - 1, row + 1);
  const minCol = Math.max(0, col - 1);
  const maxCol = Math.min(grid[row].length - 1, col + 1);
  let neighbours = 0;

  for (let i = minRow; i <= maxRow; i++) {
    for (let j = minCol; j <= maxCol; j++) {
      const onSelf = i === row && j === col;

      neighbours = !onSelf && grid[i][j] ? neighbours + 1 : neighbours + 0;
    }
  }

  return neighbours;
};

const nextGeneration = (grid) => {
  const rows = grid.length;
  const cols = grid[0].length;

  const newGrid = createNewGrid(rows, cols);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const neighbours = countNeighbours(row, col, grid);
      const isAlive = grid[row][col];
      const shouldLive = isAlive
        ? neighbours === 2 || neighbours === 3
        : neighbours === 3;

      if (shouldLive) {
        newGrid[row][col] = true;
      }
    }
  }

  return newGrid;
};

const createGosperGliderGun = (grid, startRow, startCol) => {
  const pattern = [
    [5, 1],
    [5, 2],
    [6, 1],
    [6, 2],
    [5, 11],
    [6, 11],
    [7, 11],
    [4, 12],
    [8, 12],
    [3, 13],
    [9, 13],
    [3, 14],
    [9, 14],
    [6, 15],
    [4, 16],
    [8, 16],
    [5, 17],
    [6, 17],
    [7, 17],
    [6, 18],
    [3, 21],
    [4, 21],
    [5, 21],
    [3, 22],
    [4, 22],
    [5, 22],
    [2, 23],
    [6, 23],
    [1, 25],
    [2, 25],
    [6, 25],
    [7, 25],
    [3, 35],
    [4, 35],
    [3, 36],
    [4, 36],
  ];

  for (const [row, col] of pattern) {
    const targetRow = startRow + row;
    const targetCol = startCol + col;

    if (
      targetRow >= 0 &&
      targetRow < grid.rows &&
      targetCol >= 0 &&
      targetCol < grid.cols
    ) {
      grid.matrix[targetRow][targetCol] = true;
    }
  }
};

module.exports = {
  createNewGrid,
  getGrid,
  nextGeneration,
  createGosperGliderGun,
};
