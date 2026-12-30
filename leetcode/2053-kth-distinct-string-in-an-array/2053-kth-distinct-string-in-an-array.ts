/**
 * Finds the kth distinct string in an array
 * A distinct string is one that appears exactly once in the array
 * @param arr - Array of strings to search through
 * @param k - The position (1-indexed) of the distinct string to return
 * @returns The kth distinct string, or empty string if there are fewer than k distinct strings
 */
function kthDistinct(arr: string[], k: number): string {
    // Map to store the frequency count of each string
    const frequencyMap = new Map<string, number>();
  
    // First pass: Count occurrences of each string
    for (const str of arr) {
        frequencyMap.set(str, (frequencyMap.get(str) || 0) + 1);
    }
  
    // Second pass: Find the kth distinct string (appears exactly once)
    for (const str of arr) {
        // Check if current string appears exactly once
        if (frequencyMap.get(str) === 1) {
            // Decrement k and check if we've found the kth distinct string
            k--;
            if (k === 0) {
                return str;
            }
        }
    }
  
    // Return empty string if there are fewer than k distinct strings
    return '';
}
