
/**
 * Determines if the last character is a one-bit character.
 *
 * One-bit character: 0
 * Two-bit character: 10 or 11
 *
 * @param {number[]} bits
 * @returns {boolean}
 */
function isOneBitCharacter(bits) {
    // Initialize pointer
    let i = 0;

    // Store array length
    const n = bits.length;

    // Traverse the array
    while (i < n - 1) {
        // 1: Move 2 positions
        // 0: Move 1 position
        i += bits[i] + 1;
    }

    // Check if we land on the last position
    return i === n - 1;
}
