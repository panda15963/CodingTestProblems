/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canPartitionKSubsets = function(nums, k) {
    // Calculate total sum
    const totalSum = nums.reduce((accumulator, current) => accumulator + current, 0);

    // Check if total sum is divisible by k
    if (totalSum % k !== 0) {
        return false;
    }

    // Target sum for each subset
    const targetSum = totalSum / k;

    // Track current sum of each subset
    const currentSubsetSums = Array(k).fill(0);

    // Sort in descending order
    nums.sort((a, b) => b - a);

    // If the largest number exceeds target, partition is impossible
    if (nums[0] > targetSum) {
        return false;
    }

    /**
     * DFS to place each number into subsets
     */
    const depthFirstSearch = (index) => {
        // All numbers have been placed
        if (index === nums.length) {
            return true;
        }

        for (let subsetIndex = 0; subsetIndex < k; subsetIndex++) {
            // Skip subsets with the same current sum
            if (
                subsetIndex > 0 &&
                currentSubsetSums[subsetIndex] === currentSubsetSums[subsetIndex - 1]
            ) {
                continue;
            }

            // Add current number
            currentSubsetSums[subsetIndex] += nums[index];

            // Check if the subset sum is valid
            if (
                currentSubsetSums[subsetIndex] <= targetSum &&
                depthFirstSearch(index + 1)
            ) {
                return true;
            }

            // Backtracking
            currentSubsetSums[subsetIndex] -= nums[index];
        }

        return false;
    };

    return depthFirstSearch(0);
};