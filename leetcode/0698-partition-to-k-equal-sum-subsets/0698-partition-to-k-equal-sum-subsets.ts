/**
 * Determines if array nums can be partitioned into k equal sum subsets
 * @param nums - Array of positive integers to partition
 * @param k - Number of subsets to create
 * @returns true if nums can be partitioned into k equal sum subsets, false otherwise
 */
function canPartitionKSubsets(nums: number[], k: number): boolean {
    // Calculate total sum and check if it's divisible by k
    let totalSum: number = nums.reduce((accumulator, current) => accumulator + current, 0);
  
    // If total sum is not divisible by k, equal partitions are impossible
    if (totalSum % k !== 0) {
        return false;
    }
  
    // Calculate target sum for each subset
    const targetSum: number = totalSum / k;
  
    // Array to track current sum of each subset
    const currentSubsetSums: number[] = Array(k).fill(0);
  
    // Sort array in descending order for optimization (try larger numbers first)
    nums.sort((a, b) => b - a);
  
    /**
     * Recursive DFS function to try placing each number into subsets
     * @param index - Current index in nums array being processed
     * @returns true if valid partition is found from this state
     */
    const depthFirstSearch = (index: number): boolean => {
        // Base case: all numbers have been successfully placed
        if (index === nums.length) {
            return true;
        }
      
        // Try placing current number in each subset
        for (let subsetIndex = 0; subsetIndex < k; subsetIndex++) {
            // Optimization: skip duplicate empty subsets
            // If previous subset has same sum, no need to try again
            if (subsetIndex > 0 && currentSubsetSums[subsetIndex] === currentSubsetSums[subsetIndex - 1]) {
                continue;
            }
          
            // Add current number to this subset
            currentSubsetSums[subsetIndex] += nums[index];
          
            // If subset sum doesn't exceed target and recursive call succeeds
            if (currentSubsetSums[subsetIndex] <= targetSum && depthFirstSearch(index + 1)) {
                return true;
            }
          
            // Backtrack: remove current number from this subset
            currentSubsetSums[subsetIndex] -= nums[index];
        }
      
        // No valid placement found for current number
        return false;
    };
  
    // Start DFS from first element
    return depthFirstSearch(0);
}
