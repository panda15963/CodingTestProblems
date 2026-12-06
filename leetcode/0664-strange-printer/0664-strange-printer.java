class Solution {
    public int strangePrinter(String s) {
        // Initialize a large value representing infinity for comparison
        final int INF = 1 << 30;
      
        // Get the length of the input string
        int n = s.length();
      
        // dp[i][j] represents minimum number of turns to print substring s[i...j]
        int[][] dp = new int[n][n];
      
        // Initialize all values to infinity
        for (int[] row : dp) {
            Arrays.fill(row, INF);
        }
      
        // Build the DP table from bottom-right to top-left
        // Process smaller substrings before larger ones
        for (int i = n - 1; i >= 0; i--) {
            // Single character always takes 1 turn to print
            dp[i][i] = 1;
          
            // Process all substrings starting at position i
            for (int j = i + 1; j < n; j++) {
                // If characters at both ends are the same
                if (s.charAt(i) == s.charAt(j)) {
                    // We can print s[i] when printing s[j], so same cost as s[i...j-1]
                    dp[i][j] = dp[i][j - 1];
                } else {
                    // Characters at ends are different, try all split points
                    for (int k = i; k < j; k++) {
                        // Split at position k and find minimum cost
                        // Cost = print s[i...k] + print s[k+1...j]
                        dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j]);
                    }
                }
            }
        }
      
        // Return minimum turns needed to print entire string
        return dp[0][n - 1];
    }
}
