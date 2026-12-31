/**
 * Finds the minimum sum of ASCII values of characters that need to be deleted
 * from both strings to make them equal
 * @param s1 - First input string
 * @param s2 - Second input string
 * @returns The minimum ASCII sum of deleted characters
 */
function minimumDeleteSum(s1: string, s2: string): number {
    const length1: number = s1.length;
    const length2: number = s2.length;
  
    // dp[i][j] represents the minimum ASCII sum of deleted characters
    // to make s1[0...i-1] and s2[0...j-1] equal
    const dp: number[][] = Array.from(
        { length: length1 + 1 }, 
        () => Array(length2 + 1).fill(0)
    );
  
    // Initialize first column: delete all characters from s1[0...i-1]
    for (let i = 1; i <= length1; i++) {
        dp[i][0] = dp[i - 1][0] + s1.charCodeAt(i - 1);
    }
  
    // Initialize first row: delete all characters from s2[0...j-1]
    for (let j = 1; j <= length2; j++) {
        dp[0][j] = dp[0][j - 1] + s2.charCodeAt(j - 1);
    }
  
    // Fill the dp table
    for (let i = 1; i <= length1; i++) {
        for (let j = 1; j <= length2; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                // Characters match, no deletion needed
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                // Characters don't match, delete from either s1 or s2
                // Choose the option with minimum ASCII sum
                dp[i][j] = Math.min(
                    dp[i - 1][j] + s1.charCodeAt(i - 1),  // Delete from s1
                    dp[i][j - 1] + s2.charCodeAt(j - 1)   // Delete from s2
                );
            }
        }
    }
  
    return dp[length1][length2];
}
