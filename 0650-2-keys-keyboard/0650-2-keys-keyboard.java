class Solution {
    // Memoization array to store computed results for dynamic programming
    private int[] memo;
  
    /**
     * Finds the minimum number of operations to get exactly n 'A's on screen.
     * Starting with one 'A', you can only Copy All or Paste.
     * 
     * @param n The target number of 'A's
     * @return The minimum number of operations needed
     */
    public int minSteps(int n) {
        // Initialize memoization array with size n+1 to handle indices 0 to n
        memo = new int[n + 1];
        // Fill with -1 to indicate uncomputed states
        Arrays.fill(memo, -1);
      
        // Start the recursive computation
        return dfs(n);
    }
  
    /**
     * Recursive helper function with memoization to calculate minimum steps.
     * The key insight: to get n characters, we can get n/i characters first,
     * then copy once and paste (i-1) times, totaling i operations.
     * 
     * @param n Current target number of 'A's
     * @return Minimum operations needed to reach n 'A's
     */
    private int dfs(int n) {
        // Base case: already have 1 'A', need 0 operations
        if (n == 1) {
            return 0;
        }
      
        // Return memoized result if already computed
        if (memo[n] != -1) {
            return memo[n];
        }
      
        // Initialize answer with worst case: copy once, then paste (n-1) times
        int minOperations = n;
      
        // Try all possible divisors of n
        // We only need to check up to sqrt(n) for efficiency
        for (int divisor = 2; divisor * divisor <= n; ++divisor) {
            if (n % divisor == 0) {
                // If divisor divides n, we can:
                // 1. First get n/divisor 'A's
                // 2. Then copy once and paste (divisor-1) times = divisor operations
                minOperations = Math.min(minOperations, dfs(n / divisor) + divisor);
            }
        }
      
        // Store the computed result in memoization array
        memo[n] = minOperations;
        return minOperations;
    }
}
