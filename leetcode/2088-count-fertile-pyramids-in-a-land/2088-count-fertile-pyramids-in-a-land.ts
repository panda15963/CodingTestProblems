function countPyramids(grid: number[][]): number {
    const rows: number = grid.length;
    const cols: number = grid[0].length;
  
    // dp[i][j] represents the maximum height of pyramid with (i,j) as apex
    const dp: number[][] = Array(rows).fill(0).map(() => Array(cols).fill(0));
    let totalPyramids: number = 0;
  
    // Count regular pyramids (pointing downward)
    // Process from bottom to top
    for (let i = rows - 1; i >= 0; i--) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 0) {
                // No pyramid possible at empty cell
                dp[i][j] = -1;
            } else if (i === rows - 1 || j === 0 || j === cols - 1) {
                // Edge cells can't form pyramids (no space for base)
                dp[i][j] = 0;
            } else {
                // Calculate maximum pyramid height based on three cells below
                // Take minimum of three adjacent cells in row below and add 1
                dp[i][j] = Math.min(dp[i + 1][j - 1], 
                                    dp[i + 1][j], 
                                    dp[i + 1][j + 1]) + 1;
                // Add count of pyramids with current cell as apex
                totalPyramids += dp[i][j];
            }
        }
    }
  
    // Count inverse pyramids (pointing upward)
    // Process from top to bottom
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 0) {
                // No pyramid possible at empty cell
                dp[i][j] = -1;
            } else if (i === 0 || j === 0 || j === cols - 1) {
                // Edge cells can't form pyramids (no space for base)
                dp[i][j] = 0;
            } else {
                // Calculate maximum pyramid height based on three cells above
                // Take minimum of three adjacent cells in row above and add 1
                dp[i][j] = Math.min(dp[i - 1][j - 1], 
                                    dp[i - 1][j], 
                                    dp[i - 1][j + 1]) + 1;
                // Add count of pyramids with current cell as apex
                totalPyramids += dp[i][j];
            }
        }
    }
  
    return totalPyramids;
}
