/**
 * Finds three non-overlapping subarrays of length k with maximum sum.
 * Returns the starting indices of the three subarrays in ascending order.
 * If multiple answers exist, returns the lexicographically smallest one.
 * 
 * @param nums - The input array of numbers
 * @param k - The length of each subarray
 * @returns Array containing starting indices of three subarrays
 */
function maxSumOfThreeSubarrays(nums: number[], k: number): number[] {
    const arrayLength: number = nums.length;
  
    // Build prefix sum array for efficient subarray sum calculation
    // prefixSum[i] represents sum of elements from index 0 to i-1
    const prefixSum: number[] = Array(arrayLength + 1).fill(0);
    for (let i = 0; i < arrayLength; ++i) {
        prefixSum[i + 1] = prefixSum[i] + nums[i];
    }

    // prefixMax[i] stores [maxSum, startIndex] of best subarray ending at or before index i
    const prefixMax: number[][] = Array(arrayLength)
        .fill([])
        .map(() => new Array(2).fill(0));
  
    // suffixMax[i] stores [maxSum, startIndex] of best subarray starting at or after index i
    const suffixMax: number[][] = Array(arrayLength)
        .fill([])
        .map(() => new Array(2).fill(0));

    // Calculate maximum subarray sum for left part (first subarray)
    // Iterate through all possible positions for first subarray
    for (let i = 0, maxSum = 0, bestIndex = 0; i < arrayLength - k + 1; ++i) {
        const currentSum: number = prefixSum[i + k] - prefixSum[i];
      
        if (currentSum > maxSum) {
            // Found better subarray, update tracking
            prefixMax[i + k - 1] = [currentSum, i];
            maxSum = currentSum;
            bestIndex = i;
        } else {
            // Keep previous best subarray
            prefixMax[i + k - 1] = [maxSum, bestIndex];
        }
    }

    // Calculate maximum subarray sum for right part (third subarray)
    // Iterate backwards through all possible positions for third subarray
    for (let i = arrayLength - k, maxSum = 0, bestIndex = 0; i >= 0; --i) {
        const currentSum: number = prefixSum[i + k] - prefixSum[i];
      
        if (currentSum >= maxSum) {
            // Found better or equal subarray (>= ensures lexicographically smallest)
            suffixMax[i] = [currentSum, i];
            maxSum = currentSum;
            bestIndex = i;
        } else {
            // Keep previous best subarray
            suffixMax[i] = [maxSum, bestIndex];
        }
    }

    // Find optimal middle subarray position
    let result: number[] = [];
  
    // Iterate through all possible positions for middle subarray
    for (let middleStart = k, maxTotalSum = 0; middleStart < arrayLength - 2 * k + 1; ++middleStart) {
        // Calculate total sum of three subarrays:
        // - Best left subarray ending before middle
        // - Current middle subarray
        // - Best right subarray starting after middle
        const currentTotalSum: number = 
            prefixSum[middleStart + k] - prefixSum[middleStart] +  // Middle subarray sum
            prefixMax[middleStart - 1][0] +                         // Best left subarray sum
            suffixMax[middleStart + k][0];                          // Best right subarray sum
      
        if (currentTotalSum > maxTotalSum) {
            // Found better configuration
            result = [
                prefixMax[middleStart - 1][1],  // Left subarray start index
                middleStart,                     // Middle subarray start index
                suffixMax[middleStart + k][1]    // Right subarray start index
            ];
            maxTotalSum = currentTotalSum;
        }
    }

    return result;
}
