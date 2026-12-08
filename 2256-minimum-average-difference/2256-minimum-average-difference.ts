/**
 * Finds the index where the absolute difference between the average of elements
 * from start to that index and the average of remaining elements is minimized
 * @param nums - Array of numbers to process
 * @returns The index with minimum average difference
 */
function minimumAverageDifference(nums: number[]): number {
    const arrayLength: number = nums.length;
  
    // Track sum of elements from start to current index
    let prefixSum: number = 0;
  
    // Initialize suffix sum with total sum of all elements
    let suffixSum: number = nums.reduce((accumulator, current) => accumulator + current, 0);
  
    // Track the index with minimum average difference
    let resultIndex: number = 0;
  
    // Track the minimum average difference found so far
    let minimumDifference: number = suffixSum;
  
    // Iterate through each possible split point
    for (let currentIndex = 0; currentIndex < arrayLength; ++currentIndex) {
        // Update prefix sum by adding current element
        prefixSum += nums[currentIndex];
      
        // Update suffix sum by removing current element
        suffixSum -= nums[currentIndex];
      
        // Calculate average of left partition (from start to current index)
        const leftAverage: number = Math.floor(prefixSum / (currentIndex + 1));
      
        // Calculate average of right partition (remaining elements)
        // Handle edge case when right partition is empty
        const rightElementsCount: number = arrayLength - currentIndex - 1;
        const rightAverage: number = rightElementsCount === 0 ? 0 : Math.floor(suffixSum / rightElementsCount);
      
        // Calculate absolute difference between the two averages
        const currentDifference: number = Math.abs(leftAverage - rightAverage);
      
        // Update result if current difference is smaller than minimum found so far
        if (currentDifference < minimumDifference) {
            resultIndex = currentIndex;
            minimumDifference = currentDifference;
        }
    }
  
    return resultIndex;
}
