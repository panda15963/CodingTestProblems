/**
 * Finds the maximum length of a chain where each pair [a, b] can be followed by [c, d] if b < c
 * @param pairs - Array of number pairs where each pair represents [start, end]
 * @returns The length of the longest chain that can be formed
 */
function findLongestChain(pairs: number[][]): number {
    // Sort pairs by their ending values in ascending order
    // This greedy approach ensures we always consider pairs that end earliest first
    pairs.sort((a: number[], b: number[]) => a[1] - b[1]);
  
    // Initialize chain length counter and previous pair's end value
    let chainLength: number = 0;
    let previousEnd: number = -Infinity;
  
    // Iterate through sorted pairs
    for (const [currentStart, currentEnd] of pairs) {
        // If current pair's start is greater than previous pair's end, we can add it to the chain
        if (previousEnd < currentStart) {
            chainLength++;
            previousEnd = currentEnd;
        }
    }
  
    return chainLength;
}
