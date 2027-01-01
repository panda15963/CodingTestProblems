/**
 * Determines if the last character must be a one-bit character (0)
 * Characters can be represented as:
 * - One-bit character: 0
 * - Two-bit character: 10 or 11
 * 
 * @param bits - Array of bits representing encoded characters
 * @returns true if the last character is a one-bit character, false otherwise
 */
function isOneBitCharacter(bits: number[]): boolean {
    // Initialize pointer to traverse the bits array
    let i: number = 0;
  
    // Store the length of the bits array
    const n: number = bits.length;
  
    // Traverse the array until we reach the second-to-last position
    // We stop at n-1 because we want to check if we land exactly on the last bit
    while (i < n - 1) {
        // If current bit is 1, it forms a two-bit character (10 or 11), so skip 2 positions
        // If current bit is 0, it's a one-bit character, so skip 1 position
        // This is achieved by adding (bits[i] + 1) to i:
        // - When bits[i] = 1: move by 1 + 1 = 2 positions
        // - When bits[i] = 0: move by 0 + 1 = 1 position
        i += bits[i] + 1;
    }
  
    // If we land exactly on the last position (n-1), it means the last character
    // is a one-bit character (0). Otherwise, we've gone past it as part of a
    // two-bit character
    return i === n - 1;
}
