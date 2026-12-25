/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxAreaOfIsland = function(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    // Directions: up, right, down, left
    const directions = [-1, 0, 1, 0, -1];

    /**
     * Depth-first search to calculate island area
     */
    const depthFirstSearch = (row, col) => {
        // Base case: water or visited cell
        if (grid[row][col] === 0) {
            return 0;
        }

        // Count current cell
        let currentArea = 1;

        // Mark as visited
        grid[row][col] = 0;

        // Explore all 4 adjacent directions
        for (let dirIndex = 0; dirIndex < 4; dirIndex++) {
            const nextRow = row + directions[dirIndex];
            const nextCol = col + directions[dirIndex + 1];

            // Check grid boundaries
            if (
                nextRow >= 0 &&
                nextRow < rows &&
                nextCol >= 0 &&
                nextCol < cols
            ) {
                currentArea += depthFirstSearch(nextRow, nextCol);
            }
        }

        return currentArea;
    };

    let maxArea = 0;

    // Iterate through every cell
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            maxArea = Math.max(
                maxArea,
                depthFirstSearch(row, col)
            );
        }
    }

    return maxArea;
};