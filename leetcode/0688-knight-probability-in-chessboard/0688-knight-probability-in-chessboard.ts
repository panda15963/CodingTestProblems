/**
 * Calculates the probability that a knight remains on the board after exactly k moves
 * @param n - The size of the n x n chessboard
 * @param k - The number of moves the knight will make
 * @param row - The starting row position of the knight
 * @param column - The starting column position of the knight
 * @returns The probability that the knight remains on the board
 */
function knightProbability(n: number, k: number, row: number, column: number): number {
    // Create a 3D DP array: dp[move][row][col]
    // dp[h][i][j] represents the probability of reaching position (i, j) after h moves
    const dp: number[][][] = Array.from({ length: k + 1 }, () =>
        Array.from({ length: n }, () => Array(n).fill(0)),
    );
  
    // Initialize: probability of being at any position after 0 moves is 1
    // (assuming we start from a valid position)
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < n; ++j) {
            dp[0][i][j] = 1;
        }
    }
  
    // Knight moves: 8 possible directions
    // Pairs of (row offset, column offset) for each knight move
    const knightMoves: number[] = [-2, -1, 2, 1, -2, 1, 2, -1, -2];
  
    // Calculate probabilities for each number of moves
    for (let moves = 1; moves <= k; ++moves) {
        // For each position on the board
        for (let currentRow = 0; currentRow < n; ++currentRow) {
            for (let currentCol = 0; currentCol < n; ++currentCol) {
                // Check all 8 possible knight moves
                for (let direction = 0; direction < 8; ++direction) {
                    // Calculate the previous position that could lead to current position
                    const previousRow: number = currentRow + knightMoves[direction];
                    const previousCol: number = currentCol + knightMoves[direction + 1];
                  
                    // If the previous position is valid (within board boundaries)
                    if (previousRow >= 0 && previousRow < n && previousCol >= 0 && previousCol < n) {
                        // Add the probability of reaching current position from previous position
                        // Divide by 8 since knight has 8 equally likely moves
                        dp[moves][currentRow][currentCol] += dp[moves - 1][previousRow][previousCol] / 8;
                    }
                }
            }
        }
    }
  
    // Return the probability of being at the starting position after k moves
    return dp[k][row][column];
}
