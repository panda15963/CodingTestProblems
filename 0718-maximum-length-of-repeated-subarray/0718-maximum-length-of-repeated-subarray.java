class Solution {
    /**
     * Find the length of the longest common subarray between two arrays.
     * Uses dynamic programming to track the longest common subarray ending at each position.
     *
     * @param nums1 First integer array
     * @param nums2 Second integer array
     * @return Length of the longest common subarray
     */
    public int findLength(int[] nums1, int[] nums2) {
        int length1 = nums1.length;
        int length2 = nums2.length;

        // dp[i][j] represents the length of longest common subarray
        // ending at nums1[i-1] and nums2[j-1]
        int[][] dp = new int[length1 + 1][length2 + 1];

        int maxLength = 0;

        // Iterate through all positions in both arrays
        for (int i = 1; i <= length1; i++) {
            for (int j = 1; j <= length2; j++) {
                // If elements match, extend the common subarray from previous position
                if (nums1[i - 1] == nums2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                    // Update the maximum length found so far
                    maxLength = Math.max(maxLength, dp[i][j]);
                }
                // If elements don't match, dp[i][j] remains 0 (default value)
            }
        }

        return maxLength;
    }
}
