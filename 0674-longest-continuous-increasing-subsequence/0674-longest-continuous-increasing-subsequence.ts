/**
 * Finds the length of the longest continuous increasing subsequence (LCIS)
 * @param nums - The input array of numbers
 * @returns The length of the longest continuous increasing subsequence
 */
function findLengthOfLCIS(nums: number[]): number {
    // Initialize the maximum length and current sequence length
    let maxLength: number = 1;
    let currentLength: number = 1;
  
    // Iterate through the array starting from the second element
    for (let i: number = 1; i < nums.length; i++) {
        // Check if current element is greater than previous element
        if (nums[i - 1] < nums[i]) {
            // Increment current sequence length
            currentLength++;
            // Update maximum length if current sequence is longer
            maxLength = Math.max(maxLength, currentLength);
        } else {
            // Reset current sequence length when sequence breaks
            currentLength = 1;
        }
    }
  
    return maxLength;
}
