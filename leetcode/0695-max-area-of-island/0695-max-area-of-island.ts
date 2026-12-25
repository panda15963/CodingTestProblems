/**
 * Finds the maximum area of an island in a binary grid
 * An island is a group of 1's (representing land) connected 4-directionally (horizontal or vertical)
 * @param grid - 2D binary grid where 1 represents land and 0 represents water
 * @returns The area of the largest island in the grid
 */
function maxAreaOfIsland(grid: number[][]): number {
    const rows: number = grid.length;
    const cols: number = grid[0].length;
  
    // Direction array for exploring 4 adjacent cells (up, right, down, left)
    // Using a condensed format: [dx1, dy1, dx2, dy2, dx3, dy3, dx4, dy4, dx1]
    const directions: number[] = [-1, 0, 1, 0, -1];
  
    /**
     * Depth-first search to calculate the area of an island starting from position (row, col)
     * Marks visited cells as 0 to avoid revisiting
     * @param row - Current row index
     * @param col - Current column index
     * @returns The area of the island connected to this cell
     */
    const depthFirstSearch = (row: number, col: number): number => {
        // Base case: if current cell is water (0), return 0
        if (grid[row][col] === 0) {
            return 0;
        }
      
        // Count current cell as part of island area
        let currentArea: number = 1;
      
        // Mark current cell as visited by setting it to 0
        grid[row][col] = 0;
      
        // Explore all 4 adjacent directions
        for (let dirIndex = 0; dirIndex < 4; dirIndex++) {
            const nextRow: number = row + directions[dirIndex];
            const nextCol: number = col + directions[dirIndex + 1];
          
            // Check if the next position is within grid boundaries
            if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols) {
                // Recursively calculate area from adjacent cells
                currentArea += depthFirstSearch(nextRow, nextCol);
            }
        }
      
        return currentArea;
    };
  
    let maxArea: number = 0;
  
    // Iterate through each cell in the grid
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            // Start DFS from each unvisited land cell and update maximum area
            maxArea = Math.max(maxArea, depthFirstSearch(row, col));
        }
    }
  
    return maxArea;
}
