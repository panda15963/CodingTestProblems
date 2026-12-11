/**
 * Finds the number of longest increasing subsequences in an array
 * @param nums - The input array of numbers
 * @returns The count of longest increasing subsequences
 */
function findNumberOfLIS(nums: number[]): number {
    const length = nums.length;
    let totalCount = 0;
    let maxLength = 0;
  
    // dp[i] represents the length of the longest increasing subsequence ending at index i
    const dp: number[] = Array(length).fill(1);
  
    // count[i] represents the number of longest increasing subsequences ending at index i
    const count: number[] = Array(length).fill(1);
  
    // Iterate through each position in the array
    for (let i = 0; i < length; ++i) {
        // Check all previous elements
        for (let j = 0; j < i; ++j) {
            // If current element is greater than previous element, we can extend the subsequence
            if (nums[j] < nums[i]) {
                if (dp[i] < dp[j] + 1) {
                    // Found a longer subsequence ending at i
                    dp[i] = dp[j] + 1;
                    count[i] = count[j];
                } else if (dp[i] === dp[j] + 1) {
                    // Found another subsequence of the same length ending at i
                    count[i] += count[j];
                }
            }
        }
      
        // Update the global maximum length and count
        if (maxLength < dp[i]) {
            // Found a new maximum length
            maxLength = dp[i];
            totalCount = count[i];
        } else if (maxLength === dp[i]) {
            // Found another subsequence with the maximum length
            totalCount += count[i];
        }
    }
  
    return totalCount;
}
