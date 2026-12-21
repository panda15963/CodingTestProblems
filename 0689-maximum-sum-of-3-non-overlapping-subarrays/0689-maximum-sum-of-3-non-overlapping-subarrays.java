class Solution {
    public int[] maxSumOfThreeSubarrays(int[] nums, int k) {
        // Result array to store the starting indices of the three subarrays
        int[] result = new int[3];
      
        // Variables to track the maximum sum and current sums of windows
        int maxTotalSum = 0;
        int windowSum1 = 0;  // Sum of the first window
        int windowSum2 = 0;  // Sum of the second window
        int windowSum3 = 0;  // Sum of the third window
      
        // Track maximum values and their corresponding indices
        int maxSum1 = 0;      // Maximum sum of first window seen so far
        int maxSum1Plus2 = 0; // Maximum sum of first + second windows seen so far
      
        // Indices for tracking positions
        int maxSum1Index = 0;           // Starting index of window with maxSum1
        int maxSum1Plus2Index1 = 0;     // Starting index of first window in maxSum1Plus2
        int maxSum1Plus2Index2 = 0;     // Starting index of second window in maxSum1Plus2
      
        // Iterate through the array starting from position 2k (to accommodate three windows)
        for (int i = k * 2; i < nums.length; i++) {
            // Update the three sliding window sums
            windowSum1 += nums[i - k * 2];  // Add element to first window
            windowSum2 += nums[i - k];      // Add element to second window
            windowSum3 += nums[i];           // Add element to third window
          
            // Process when all three windows are fully formed
            if (i >= k * 3 - 1) {
                // Update maximum sum for the first window if current is greater
                if (windowSum1 > maxSum1) {
                    maxSum1 = windowSum1;
                    maxSum1Index = i - k * 3 + 1;  // Starting index of first window
                }
              
                // Update maximum sum for first + second windows if current combination is greater
                if (maxSum1 + windowSum2 > maxSum1Plus2) {
                    maxSum1Plus2 = maxSum1 + windowSum2;
                    maxSum1Plus2Index1 = maxSum1Index;      // Use the best first window index
                    maxSum1Plus2Index2 = i - k * 2 + 1;     // Current second window starting index
                }
              
                // Update maximum total sum if current combination of all three windows is greater
                if (maxSum1Plus2 + windowSum3 > maxTotalSum) {
                    maxTotalSum = maxSum1Plus2 + windowSum3;
                    result = new int[] {
                        maxSum1Plus2Index1,     // Best first window starting index
                        maxSum1Plus2Index2,     // Best second window starting index
                        i - k + 1               // Current third window starting index
                    };
                }
              
                // Slide the windows: remove the leftmost element from each window
                windowSum1 -= nums[i - k * 3 + 1];
                windowSum2 -= nums[i - k * 2 + 1];
                windowSum3 -= nums[i - k + 1];
            }
        }
      
        return result;
    }
}
