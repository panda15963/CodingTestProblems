class Solution {
    public double knightProbability(int n, int k, int row, int column) {
        // dp[moves][r][c] represents the probability of knight staying on board
        // after 'moves' moves starting from position (r, c)
        double[][][] dp = new double[k + 1][n][n];
      
        // Base case: with 0 moves, knight is definitely on board (probability = 1)
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                dp[0][i][j] = 1.0;
            }
        }
      
        // Knight moves in chess: 8 possible L-shaped moves
        // Each pair of consecutive elements represents (deltaRow, deltaCol)
        int[] directions = {-2, -1, -2, 1, -1, -2, -1, 2, 1, -2, 1, 2, 2, -1, 2, 1};
      
        // Calculate probability for each number of moves from 1 to k
        for (int move = 1; move <= k; move++) {
            // For each position on the board
            for (int currentRow = 0; currentRow < n; currentRow++) {
                for (int currentCol = 0; currentCol < n; currentCol++) {
                    // Try all 8 possible knight moves
                    for (int dir = 0; dir < 8; dir++) {
                        int prevRow = currentRow + directions[dir * 2];
                        int prevCol = currentCol + directions[dir * 2 + 1];
                      
                        // Check if the previous position is within board boundaries
                        if (prevRow >= 0 && prevRow < n && prevCol >= 0 && prevCol < n) {
                            // Add probability from previous position divided by 8
                            // (since knight has 8 equally likely moves)
                            dp[move][currentRow][currentCol] += dp[move - 1][prevRow][prevCol] / 8.0;
                        }
                    }
                }
            }
        }
      
        // Return the probability of staying on board after k moves from (row, column)
        return dp[k][row][column];
    }
}
