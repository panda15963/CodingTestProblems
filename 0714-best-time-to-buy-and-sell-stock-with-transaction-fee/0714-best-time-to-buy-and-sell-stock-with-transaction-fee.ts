/**
 * Calculates the maximum profit from stock transactions with a transaction fee
 * @param prices - Array of stock prices for each day
 * @param fee - Transaction fee charged for each complete transaction (buy + sell)
 * @returns Maximum profit achievable
 */
function maxProfit(prices: number[], fee: number): number {
    const numDays: number = prices.length;
  
    // Memoization table: memo[day][holdingStock]
    // memo[i][0] = max profit at day i without holding stock
    // memo[i][1] = max profit at day i while holding stock
    const memo: number[][] = Array.from({ length: numDays }, () => [-1, -1]);
  
    /**
     * Dynamic programming helper function using memoization
     * @param currentDay - Current day index
     * @param isHoldingStock - 1 if currently holding stock, 0 otherwise
     * @returns Maximum profit from current state onwards
     */
    const calculateMaxProfit = (currentDay: number, isHoldingStock: number): number => {
        // Base case: no more days left
        if (currentDay >= numDays) {
            return 0;
        }
      
        // Return memoized result if already calculated
        if (memo[currentDay][isHoldingStock] !== -1) {
            return memo[currentDay][isHoldingStock];
        }
      
        // Option 1: Do nothing today (skip to next day)
        let maxProfitFromCurrentState: number = calculateMaxProfit(currentDay + 1, isHoldingStock);
      
        if (isHoldingStock) {
            // Option 2: Sell stock today (pay transaction fee)
            const profitFromSelling: number = prices[currentDay] + calculateMaxProfit(currentDay + 1, 0) - fee;
            maxProfitFromCurrentState = Math.max(maxProfitFromCurrentState, profitFromSelling);
        } else {
            // Option 2: Buy stock today
            const profitFromBuying: number = -prices[currentDay] + calculateMaxProfit(currentDay + 1, 1);
            maxProfitFromCurrentState = Math.max(maxProfitFromCurrentState, profitFromBuying);
        }
      
        // Store and return the result
        memo[currentDay][isHoldingStock] = maxProfitFromCurrentState;
        return maxProfitFromCurrentState;
    };
  
    // Start from day 0 without holding any stock
    return calculateMaxProfit(0, 0);
}
