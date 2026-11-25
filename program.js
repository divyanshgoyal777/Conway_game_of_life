const grid = [
    [false, false, false, false, false, false, false, false, false, false],
    [false, false, false, false, false, false, false, false, false, false],
    [false, false, true, false, false, false, false, false, false, false],
    [false, false, false, true, false, false, false, false, false, false],
    [false, true, true, true, false, false, false, false, false, false],
    [false, false, false, false, false, false, false, false, false, false],
    [false, false, false, false, false, false, false, false, false, false],
    [false, false, false, false, false, false, false, false, false, false],
    [false, false, false, false, false, false, false, false, false, false],
    [false, false, false, false, false, false, false, false, false, false]
];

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

const printGrid = function (grid) {
    for (let i = 0; i < grid.length; i++) {
        let line = "";
        for (let j = 0; j < grid[i].length; j++) {
            if (grid[i][j]) {
                line += "# ";
            } else {
                line += ". ";
            }
        }
        console.log(line);
    }
};

let currentGrid = grid;

for (let generation = 0; generation < 20; generation++) {
    console.log(`Generation ${generation}`);
    printGrid(currentGrid);

    currentGrid = nextGeneration(currentGrid);
}