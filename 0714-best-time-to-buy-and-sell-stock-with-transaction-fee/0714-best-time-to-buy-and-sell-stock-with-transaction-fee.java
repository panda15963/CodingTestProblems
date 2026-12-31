class Solution {
    // Memoization table: dp[day][holdingStock]
    // dp[i][0] = max profit on day i without holding stock
    // dp[i][1] = max profit on day i while holding stock
    private Integer[][] dp;
    private int[] prices;
    private int fee;

    public int maxProfit(int[] prices, int fee) {
        // Initialize memoization table
        dp = new Integer[prices.length][2];
        this.prices = prices;
        this.fee = fee;
      
        // Start from day 0 without holding any stock
        return dfs(0, 0);
    }

    /**
     * Calculate maximum profit using DFS with memoization
     * @param day - current day index
     * @param holdingStock - 0: not holding stock, 1: holding stock
     * @return maximum profit from current state
     */
    private int dfs(int day, int holdingStock) {
        // Base case: no more days to trade
        if (day >= prices.length) {
            return 0;
        }
      
        // Return memoized result if already calculated
        if (dp[day][holdingStock] != null) {
            return dp[day][holdingStock];
        }
      
        // Option 1: Do nothing (skip current day)
        int maxProfit = dfs(day + 1, holdingStock);
      
        if (holdingStock > 0) {
            // Currently holding stock
            // Option 2: Sell stock today (pay transaction fee)
            maxProfit = Math.max(maxProfit, 
                                prices[day] + dfs(day + 1, 0) - fee);
        } else {
            // Not holding stock
            // Option 2: Buy stock today
            maxProfit = Math.max(maxProfit, 
                                -prices[day] + dfs(day + 1, 1));
        }
      
        // Memoize and return result
        return dp[day][holdingStock] = maxProfit;
    }
}
