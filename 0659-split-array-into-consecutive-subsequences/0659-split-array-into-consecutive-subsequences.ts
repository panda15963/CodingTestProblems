function isPossible(nums: number[]): boolean {
    // Map to store ending values and their corresponding subsequence lengths
    // Key: ending value of subsequences
    // Value: array of lengths of subsequences ending at this value (simulating min-heap)
    const endingValueToLengths: Map<number, number[]> = new Map();
  
    // Helper function to get the minimum value from array (simulating heap.top())
    const getMinLength = (lengths: number[]): number => {
        return Math.min(...lengths);
    };
  
    // Helper function to remove the minimum value from array (simulating heap.pop())
    const removeMinLength = (lengths: number[]): void => {
        const minValue = Math.min(...lengths);
        const index = lengths.indexOf(minValue);
        lengths.splice(index, 1);
    };
  
    // Process each number in the input array
    for (const currentNum of nums) {
        // Check if there's a subsequence ending at (currentNum - 1)
        if (endingValueToLengths.has(currentNum - 1)) {
            // Get the array of subsequences ending at (currentNum - 1)
            const previousSubsequences = endingValueToLengths.get(currentNum - 1)!;
          
            // Extend the shortest subsequence by adding current number
            const shortestLength = getMinLength(previousSubsequences);
          
            // Initialize array for current number if it doesn't exist
            if (!endingValueToLengths.has(currentNum)) {
                endingValueToLengths.set(currentNum, []);
            }
            endingValueToLengths.get(currentNum)!.push(shortestLength + 1);
          
            // Remove the extended subsequence from previous ending value
            removeMinLength(previousSubsequences);
          
            // Clean up empty entries
            if (previousSubsequences.length === 0) {
                endingValueToLengths.delete(currentNum - 1);
            }
        } else {
            // Start a new subsequence with current number
            if (!endingValueToLengths.has(currentNum)) {
                endingValueToLengths.set(currentNum, []);
            }
            endingValueToLengths.get(currentNum)!.push(1);
        }
    }
  
    // Check if all subsequences have length >= 3
    for (const [endingValue, lengthsArray] of endingValueToLengths) {
        // If any subsequence has length < 3, return false
        if (getMinLength(lengthsArray) < 3) {
            return false;
        }
    }
  
    return true;
}
