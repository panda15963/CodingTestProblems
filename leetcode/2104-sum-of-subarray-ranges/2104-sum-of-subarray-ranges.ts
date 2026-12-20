/**
 * Calculates the sum of all subarray ranges in the given array.
 * A subarray range is defined as the difference between the maximum and minimum elements in a subarray.
 * 
 * @param nums - The input array of numbers
 * @returns The sum of all subarray ranges
 */
function subArrayRanges(nums: number[]): number {
    const arrayLength: number = nums.length;
    let totalRangeSum: number = 0;
  
    // Iterate through each possible starting position of subarrays
    for (let startIndex: number = 0; startIndex < arrayLength - 1; startIndex++) {
        // Initialize min and max with the current starting element
        let currentMin: number = nums[startIndex];
        let currentMax: number = nums[startIndex];
      
        // Extend the subarray by including elements from startIndex+1 to end
        for (let endIndex: number = startIndex + 1; endIndex < arrayLength; endIndex++) {
            // Update the minimum value in the current subarray
            currentMin = Math.min(currentMin, nums[endIndex]);
            // Update the maximum value in the current subarray
            currentMax = Math.max(currentMax, nums[endIndex]);
          
            // Add the range (max - min) of current subarray to the total sum
            totalRangeSum += currentMax - currentMin;
        }
    }
  
    return totalRangeSum;
}
