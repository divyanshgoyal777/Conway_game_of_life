const r = require("raylib");
const {
  nextGeneration,
  createNewGrid,
  createGosperGliderGun,
} = require("./grid");

const handleInput = (key, world, grid, mouse) => {
  if (key === r.KEY_SPACE) {
    world.status = !world.status;
  }

  if (key === r.KEY_R) {
    grid.matrix = createNewGrid(grid.rows, grid.cols);
    createGosperGliderGun(grid, 10, 5);
    world.generation = 0;
    world.currentTime = 0;
  }

  if (world.currentTime >= world.gap && world.status) {
    grid.matrix = nextGeneration(grid.matrix);
    world.currentTime = 0;
    world.generation++;
  }

  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const row = Math.floor((mouse.y - grid.y) / grid.cellHeight);
    const col = Math.floor((mouse.x - grid.x) / grid.cellWidth);

    if (row >= 0 && row < grid.rows && col >= 0 && col < grid.cols) {
      grid.matrix[row][col] = !grid.matrix[row][col];
    }
  }
};

module.exports = { handleInput };
