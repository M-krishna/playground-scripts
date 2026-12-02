function createGrid() {
    const row = 5; const col = 5;
    return new Array(row).fill(null).map(() => {
        return new Array(col).fill(0);
    });
}

function initializeHeatSource(grid) {
    const localGrid = structuredClone(grid);

    for (let row = 0; row < localGrid.length; row++) {
        for (let col = 0; col < localGrid[row].length; col++) {
            if (row === localGrid.length - 1) {
                localGrid[row][col] = 255;
            }
        }
    }

    return localGrid;
}

const grid = createGrid();
const newGrid = initializeHeatSource(grid);

function propagateHeat() {
    // For 5x5 grid
    // We have to go from bottom to top
    // The last row is the heat source, hence we have to start from the row above it.

    const startingRow = grid.length - 2;

    for (let row = startingRow; row >= 0; row--) {
        for (let col = 0; col < grid[row].length; col++) {
            const bottomLeft = (col !== 0) ? newGrid[row + 1][col - 1] : 0;
            const bottom = newGrid[row + 1][col];
            const bottomRight = (col !== newGrid[row].length - 1) ? newGrid[row + 1][col + 1] : 0;

            const average = Math.floor((bottomLeft + bottom + bottomRight) / 3);
            const cooling = Math.floor(Math.random() * 6);
            // console.log(average - cooling);
            const heat = Math.max(0, average - cooling);

            newGrid[row][col] = heat;
        }
    }
}

console.log(newGrid);
propagateHeat();
console.log(newGrid);
propagateHeat();
console.log(newGrid);