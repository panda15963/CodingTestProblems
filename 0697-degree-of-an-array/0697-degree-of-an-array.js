/**
 * @param {number[]} nums
 * @return {number}
 */
var findShortestSubArray = function(nums) {
    // Map to store frequency count of each number
    const frequency = new Map();

    // Map to store the first occurrence index
    const firstIndex = new Map();

    // Map to store the last occurrence index
    const lastIndex = new Map();

    // Find the degree (maximum frequency) of the array
    let maxFrequency = 0;

    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];

        // Update frequency
        const currentFrequency = (frequency.get(num) || 0) + 1;
        frequency.set(num, currentFrequency);

        maxFrequency = Math.max(maxFrequency, currentFrequency);

        // Record first occurrence
        if (!firstIndex.has(num)) {
            firstIndex.set(num, i);
        }

        // Update last occurrence
        lastIndex.set(num, i);
    }

    // Find the shortest subarray with the same degree
    let minLength = Number.MAX_SAFE_INTEGER;

    // Get unique numbers
    const uniqueNums = new Set(nums);

    for (const num of uniqueNums) {
        if (frequency.get(num) === maxFrequency) {
            const subarrayLength =
                lastIndex.get(num) - firstIndex.get(num) + 1;

            minLength = Math.min(minLength, subarrayLength);
        }
    }

    return minLength;
};