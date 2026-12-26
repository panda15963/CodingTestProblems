function findShortestSubArray(nums: number[]): number {
    // Map to store frequency count of each number
    const frequency: Map<number, number> = new Map();
    // Map to store the first occurrence index of each number
    const firstIndex: Map<number, number> = new Map();
    // Map to store the last occurrence index of each number
    const lastIndex: Map<number, number> = new Map();
  
    // Find the degree (maximum frequency) of the array
    let maxFrequency = 0;
    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
      
        // Update frequency and track maximum frequency (degree)
        const currentFrequency = (frequency.get(num) || 0) + 1;
        frequency.set(num, currentFrequency);
        maxFrequency = Math.max(maxFrequency, currentFrequency);
      
        // Record first occurrence of this number
        if (!firstIndex.has(num)) {
            firstIndex.set(num, i);
        }
      
        // Update last occurrence of this number
        lastIndex.set(num, i);
    }
  
    // Find the shortest subarray with the same degree
    let minLength = Number.MAX_SAFE_INTEGER;
  
    // Create a set to avoid checking duplicate numbers
    const uniqueNums = new Set(nums);
  
    for (const num of uniqueNums) {
        // Check if this number has frequency equal to the degree
        if (frequency.get(num) === maxFrequency) {
            // Calculate subarray length from first to last occurrence
            const subarrayLength = lastIndex.get(num)! - firstIndex.get(num)! + 1;
          
            // Update minimum length if current subarray is shorter
            minLength = Math.min(minLength, subarrayLength);
        }
    }
  
    return minLength;
}
