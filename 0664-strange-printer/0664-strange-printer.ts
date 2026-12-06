/**
 * Calculates the minimum number of turns needed to print a string
 * using a strange printer that can print sequences of the same character
 * @param s - The input string to be printed
 * @returns The minimum number of printing operations needed
 */
function strangePrinter(s: string): number {
    const stringLength: number = s.length;
  
    // Initialize DP table where dp[i][j] represents minimum operations
    // to print substring from index i to j
    // Initialize with large value (1 << 30 represents a very large number)
    const dp: number[][] = Array.from(
        { length: stringLength }, 
        () => new Array<number>(stringLength).fill(1 << 30)
    );
  
    // Iterate through all possible substring lengths, starting from the end
    for (let startIndex = stringLength - 1; startIndex >= 0; startIndex--) {
        // Base case: printing a single character requires 1 operation
        dp[startIndex][startIndex] = 1;
      
        // Consider all substrings starting at startIndex
        for (let endIndex = startIndex + 1; endIndex < stringLength; endIndex++) {
            // Optimization: if characters at start and end are the same,
            // we can print them together in the same operation
            if (s[startIndex] === s[endIndex]) {
                dp[startIndex][endIndex] = dp[startIndex][endIndex - 1];
            } else {
                // Try all possible split points to find minimum operations
                for (let splitPoint = startIndex; splitPoint < endIndex; splitPoint++) {
                    dp[startIndex][endIndex] = Math.min(
                        dp[startIndex][endIndex],
                        dp[startIndex][splitPoint] + dp[splitPoint + 1][endIndex]
                    );
                }
            }
        }
    }
  
    // Return the minimum operations needed to print the entire string
    return dp[0][stringLength - 1];
}
