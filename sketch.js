const r = require("raylib");

const running = function () {
    return !r.WindowShouldClose();
};

const createNewGrid = function (rows, cols) {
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


const countNeighbours = function (row, col, grid) {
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

const nextGeneration = function (grid) {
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

const createGosperGliderGun = function (grid, startRow, startCol) {
    const pattern = [[5, 1], [5, 2], [6, 1], [6, 2], [5, 11], [6, 11], [7, 11], [4, 12], [8, 12], [3, 13], [9, 13], [3, 14], [9, 14], [6, 15], [4, 16], [8, 16], [5, 17], [6, 17], [7, 17], [6, 18], [3, 21], [4, 21], [5, 21], [3, 22], [4, 22], [5, 22], [2, 23], [6, 23], [1, 25], [2, 25], [6, 25], [7, 25], [3, 35], [4, 35], [3, 36], [4, 36]];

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

const setup = function () {
    const screen = { width: 900, height: 650, fps: 60 };
    const grid = { rows: 50, cols: 80, x: 0, y: 0 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.SetConfigFlags(r.FLAG_WINDOW_RESIZABLE);
    r.InitWindow(screen.width, screen.height, "Conway's game of life");
    r.SetWindowMinSize(500, 400);
    r.SetTargetFPS(screen.fps);

    grid.cellWidth = Math.ceil(screen.width / grid.cols);
    grid.cellHeight = Math.ceil(screen.height / grid.rows);
    grid.matrix = createNewGrid(grid.rows, grid.cols);

    createGosperGliderGun(grid, 10, 5);

    // grid.matrix = [
    //     [false, false, false, false, false, false, false, false, false, false],
    //     [false, false, false, false, false, false, false, false, false, false],
    //     [false, false, true, false, false, false, false, false, false, false],
    //     [false, false, false, true, false, false, false, false, false, false],
    //     [false, true, true, true, false, false, false, false, false, false],
    //     [false, false, false, false, false, false, false, false, false, false],
    //     [false, false, false, false, false, false, false, false, false, false],
    //     [false, false, false, false, false, false, false, false, false, false],
    //     [false, false, false, false, false, false, false, false, false, false],
    //     [false, false, false, false, false, false, false, false, false, false]
    // ];

    return { screen, grid, gap: 0.08, currentTime: 0, generation: 0, status: true };
};

const update = function (world) {
    const { screen, grid } = world;
    const key = r.GetKeyPressed();
    const mouse = r.GetMousePosition();

    screen.width = r.GetScreenWidth();
    screen.height = r.GetScreenHeight();

    grid.cellWidth = Math.ceil(screen.width / grid.cols);
    grid.cellHeight = Math.ceil(screen.height / grid.rows);

    world.currentTime += r.GetFrameTime();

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

const drawGrid = function (grid) {
    for (let row = 0; row < grid.rows; row++) {
        for (let col = 0; col < grid.cols; col++) {
            const x = grid.x + col * grid.cellWidth;
            const y = grid.y + row * grid.cellHeight;
            r.DrawRectangleLines(x, y, grid.cellWidth, grid.cellHeight, r.BLACK);
        }
    }
};

const drawMarks = function (grid) {
    for (let row = 0; row < grid.rows; row++) {
        for (let col = 0; col < grid.cols; col++) {
            const x = grid.x + col * grid.cellWidth;
            const y = grid.y + row * grid.cellHeight;
            if (grid.matrix[row][col]) r.DrawRectangle(x, y, grid.cellWidth, grid.cellHeight, r.BLACK);
        }
    }
};

const draw = function (world) {
    const { grid } = world;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    drawGrid(grid);
    drawMarks(grid);

    r.DrawText(`Generation: ${world.generation}`, 10, 10, 20, r.RED);
    r.DrawText(world.status ? "Running" : "Paused", 10, 35, 20, r.RED);
    r.DrawText("SPACE: Pause/Resume", 10, 60, 16, r.BLUE);
    r.DrawText("R: Reset", 10, 80, 16, r.BLUE);

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};