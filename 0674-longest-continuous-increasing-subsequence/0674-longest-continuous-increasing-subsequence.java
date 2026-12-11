class Solution {
    /**
     * Finds the length of the longest continuous increasing subsequence (LCIS).
     * A continuous increasing subsequence is defined as a subarray where each element
     * is strictly greater than the previous element.
     * 
     * @param nums the input array of integers
     * @return the length of the longest continuous increasing subsequence
     */
    public int findLengthOfLCIS(int[] nums) {
        // Initialize the maximum length to 1 (minimum possible length)
        int maxLength = 1;
      
        // Current consecutive increasing sequence length
        int currentLength = 1;
      
        // Iterate through the array starting from the second element
        for (int i = 1; i < nums.length; i++) {
            // Check if current element is greater than the previous element
            if (nums[i - 1] < nums[i]) {
                // Extend the current increasing sequence
                currentLength++;
                // Update maximum length if current sequence is longer
                maxLength = Math.max(maxLength, currentLength);
            } else {
                // Reset current sequence length when the increasing pattern breaks
                currentLength = 1;
            }
        }
      
        return maxLength;
    }
}
