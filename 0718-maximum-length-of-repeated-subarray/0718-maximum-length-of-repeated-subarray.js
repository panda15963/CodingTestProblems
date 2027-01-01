
/**
 * Finds the length of the longest common subarray between two arrays.
 *
 * @param {number[]} nums1 - First input array
 * @param {number[]} nums2 - Second input array
 * @returns {number} The length of the longest common subarray
 */
function findLength(nums1, nums2) {
    // Get the lengths of both arrays
    const length1 = nums1.length;
    const length2 = nums2.length;

    // Create a 2D DP table
    const dp = Array.from(
        { length: length1 + 1 },
        () => new Array(length2 + 1).fill(0)
    );

    // Track the maximum length
    let maxLength = 0;

    // Iterate through both arrays
    for (let i = 1; i <= length1; i++) {
        for (let j = 1; j <= length2; j++) {

            // Check if current elements match
            if (nums1[i - 1] === nums2[j - 1]) {

                // Extend the common subarray
                dp[i][j] = dp[i - 1][j - 1] + 1;

                // Update maximum length
                maxLength = Math.max(maxLength, dp[i][j]);
            }
        }
    }

    return maxLength;
}
