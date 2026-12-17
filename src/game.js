const r = require("raylib");
const { getGrid, createGosperGliderGun } = require("./grid");
const { handleInput } = require("./input");
const { drawGrid, drawMarks, drawInfo } = require("./draw");

const running = () => !r.WindowShouldClose();

const initializeRaylib = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.SetConfigFlags(r.FLAG_WINDOW_RESIZABLE);
  r.InitWindow(screen.width, screen.height, "Conway's game of life");
  r.SetWindowMinSize(500, 400);
  r.SetTargetFPS(screen.fps);
};

const setup = () => {
  const screen = { width: 900, height: 650, fps: 60 };
  const grid = getGrid(screen);

  initializeRaylib(screen);
  createGosperGliderGun(grid, 10, 5);

  return {
    screen,
    grid,
    gap: 0.08,
    currentTime: 0,
    generation: 0,
    status: true,
  };
};

const update = (world) => {
  const { screen, grid } = world;
  const key = r.GetKeyPressed();
  const mouse = r.GetMousePosition();

  screen.width = r.GetScreenWidth();
  screen.height = r.GetScreenHeight();

  grid.cellWidth = Math.ceil(screen.width / grid.cols);
  grid.cellHeight = Math.ceil(screen.height / grid.rows);

  world.currentTime += r.GetFrameTime();

  handleInput(key, world, grid, mouse);
};

const draw = (world) => {
  const { grid, generation, status } = world;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGrid(grid);
  drawMarks(grid);
  drawInfo(generation, status);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
