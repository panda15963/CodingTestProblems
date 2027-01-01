/**
 * Finds the length of the longest common subarray between two arrays
 * @param nums1 - First input array
 * @param nums2 - Second input array
 * @returns The length of the longest common subarray
 */
function findLength(nums1: number[], nums2: number[]): number {
    // Get the lengths of both arrays
    const length1: number = nums1.length;
    const length2: number = nums2.length;

    // Create a 2D DP table with dimensions (length1 + 1) x (length2 + 1)
    // dp[i][j] represents the length of common subarray ending at nums1[i-1] and nums2[j-1]
    const dp: number[][] = Array.from(
        { length: length1 + 1 },
        () => new Array<number>(length2 + 1).fill(0)
    );

    // Track the maximum length found
    let maxLength: number = 0;

    // Iterate through all possible positions in both arrays
    for (let i = 1; i <= length1; i++) {
        for (let j = 1; j <= length2; j++) {
            // If elements at current positions match
            if (nums1[i - 1] === nums2[j - 1]) {
                // Extend the common subarray length from the previous diagonal position
                dp[i][j] = dp[i - 1][j - 1] + 1;
                // Update the maximum length if current subarray is longer
                maxLength = Math.max(maxLength, dp[i][j]);
            }
            // If elements don't match, dp[i][j] remains 0 (already initialized)
        }
    }

    return maxLength;
}
