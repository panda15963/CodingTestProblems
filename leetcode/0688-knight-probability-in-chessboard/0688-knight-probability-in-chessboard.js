var knightProbability = function(n, k, row, column) {
    const dp = Array.from({ length: k + 1 }, () =>
        Array.from({ length: n }, () => Array(n).fill(0))
    );

    // Initialize
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            dp[0][i][j] = 1;
        }
    }

    // Knight moves
    const knightMoves = [-2, -1, 2, 1, -2, 1, 2, -1, -2];

    // Calculate probabilities
    for (let moves = 1; moves <= k; moves++) {
        for (let currentRow = 0; currentRow < n; currentRow++) {
            for (let currentCol = 0; currentCol < n; currentCol++) {
                for (let direction = 0; direction < 8; direction++) {
                    const previousRow = currentRow + knightMoves[direction];
                    const previousCol = currentCol + knightMoves[direction + 1];

                    if (
                        previousRow >= 0 &&
                        previousRow < n &&
                        previousCol >= 0 &&
                        previousCol < n
                    ) {
                        dp[moves][currentRow][currentCol] +=
                            dp[moves - 1][previousRow][previousCol] / 8;
                    }
                }
            }
        }
    }

    return dp[k][row][column];
};