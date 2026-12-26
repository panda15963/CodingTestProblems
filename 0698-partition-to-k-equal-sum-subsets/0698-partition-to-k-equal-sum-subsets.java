class Solution {
    private int[] numbers;           // Original input array
    private int[] bucketSums;        // Current sum for each subset/bucket
    private int targetSum;            // Target sum for each subset
  
    /**
     * Determines if the array can be partitioned into k subsets with equal sum
     * @param nums the input array of positive integers
     * @param k the number of subsets to partition into
     * @return true if partitioning is possible, false otherwise
     */
    public boolean canPartitionKSubsets(int[] nums, int k) {
        // Calculate total sum of all elements
        int totalSum = 0;
        for (int num : nums) {
            totalSum += num;
        }
      
        // Check if total sum is divisible by k
        if (totalSum % k != 0) {
            return false;
        }
      
        // Calculate target sum for each subset
        targetSum = totalSum / k;
      
        // Initialize bucket array to track sum of each subset
        bucketSums = new int[k];
      
        // Sort array in ascending order for optimization
        Arrays.sort(nums);
        this.numbers = nums;
      
        // Start DFS from the largest element (last index after sorting)
        return dfs(nums.length - 1);
    }
  
    /**
     * Recursive DFS to try placing elements into different buckets
     * @param elementIndex current element index to be placed
     * @return true if valid partition exists, false otherwise
     */
    private boolean dfs(int elementIndex) {
        // Base case: all elements have been successfully placed
        if (elementIndex < 0) {
            return true;
        }
      
        // Try placing current element in each bucket
        for (int bucketIndex = 0; bucketIndex < bucketSums.length; bucketIndex++) {
            // Optimization: skip buckets with same sum to avoid duplicate states
            if (bucketIndex > 0 && bucketSums[bucketIndex] == bucketSums[bucketIndex - 1]) {
                continue;
            }
          
            // Try placing element in current bucket
            bucketSums[bucketIndex] += numbers[elementIndex];
          
            // Check if placement is valid and recursively try next element
            if (bucketSums[bucketIndex] <= targetSum && dfs(elementIndex - 1)) {
                return true;
            }
          
            // Backtrack: remove element from current bucket
            bucketSums[bucketIndex] -= numbers[elementIndex];
        }
      
        // No valid placement found for current element
        return false;
    }
}
