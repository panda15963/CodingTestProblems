class Solution {
    public int minimumAverageDifference(int[] nums) {
        int arrayLength = nums.length;
      
        // Initialize prefix sum and suffix sum
        long prefixSum = 0;
        long suffixSum = 0;
      
        // Calculate total sum initially as suffix sum
        for (int num : nums) {
            suffixSum += num;
        }
      
        // Variables to track the answer
        int resultIndex = 0;
        long minimumDifference = Long.MAX_VALUE;
      
        // Iterate through each possible split point
        for (int i = 0; i < arrayLength; ++i) {
            // Update prefix sum by adding current element
            prefixSum += nums[i];
            // Update suffix sum by removing current element
            suffixSum -= nums[i];
          
            // Calculate average of left part (indices 0 to i)
            long leftAverage = prefixSum / (i + 1);
          
            // Calculate average of right part (indices i+1 to n-1)
            // Handle edge case when right part is empty
            long rightAverage = (arrayLength - i - 1 == 0) ? 0 : suffixSum / (arrayLength - i - 1);
          
            // Calculate absolute difference between two averages
            long currentDifference = Math.abs(leftAverage - rightAverage);
          
            // Update minimum difference and corresponding index if current is smaller
            if (currentDifference < minimumDifference) {
                resultIndex = i;
                minimumDifference = currentDifference;
            }
        }
      
        return resultIndex;
    }
}
